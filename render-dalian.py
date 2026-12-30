"""Render the offline Dalian basemap from OpenFreeMap / OpenMapTiles data."""
from pathlib import Path
import math, json, struct, concurrent.futures, argparse
import requests
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
CACHE = ROOT / '.map-cache'
CACHE.mkdir(exist_ok=True)
VIEWS = {
    'full': ('dalian.webp',6861.15,3132.05,5.25,4.2,13),
    'east': ('dalian-east.webp',6863.43,3132.5,3.1875,2.55,14),
    'center': ('dalian-center.webp',6862.25,3132.3,2.4,1.92,14),
    'coast': ('dalian-coast.webp',6861.6,3133.7,2.65,2.12,14)
}
parser=argparse.ArgumentParser()
parser.add_argument('--view',choices=VIEWS,default='full')
args=parser.parse_args()
OUTPUT,LEFT,TOP,WIDTH,HEIGHT,ZOOM=VIEWS[args.view]
TILE_FACTOR=2**(ZOOM-13)
W, H = 1800, 1440
SCALE = W / WIDTH

def varint(data, pos):
    n = shift = 0
    while True:
        b = data[pos]; pos += 1
        n |= (b & 127) << shift
        if b < 128: return n, pos
        shift += 7

def fields(data):
    pos = 0
    while pos < len(data):
        tag, pos = varint(data,pos); wire=tag&7
        if wire == 0: value,pos=varint(data,pos)
        elif wire == 2:
            length,pos=varint(data,pos); value=data[pos:pos+length];pos+=length
        elif wire in (1,5):
            length=8 if wire==1 else 4;value=data[pos:pos+length];pos+=length
        else: raise ValueError(wire)
        yield tag>>3, wire, value

def packed(data):
    out=[];pos=0
    while pos<len(data): n,pos=varint(data,pos);out.append(n)
    return out

def value(data):
    for key,wire,v in fields(data):
        if key==1:return v.decode('utf-8')
        if key in (4,5,7):return v
        if key==6:return (v>>1)^-(v&1)
        if key==2:return struct.unpack('<f',v)[0]
        if key==3:return struct.unpack('<d',v)[0]

def decode_tile(data, tx, ty):
    result=[]
    for key,_,layer in fields(data):
        if key!=3:continue
        keys=[];values=[];features=[];extent=4096;name=''
        for k,_,v in fields(layer):
            if k==1:name=v.decode()
            elif k==2:features.append(v)
            elif k==3:keys.append(v.decode())
            elif k==4:values.append(value(v))
            elif k==5:extent=v
        for feature in features:
            props={};kind=0;geometry=[]
            for k,_,v in fields(feature):
                if k==2:
                    tags=packed(v);props={keys[tags[i]]:values[tags[i+1]] for i in range(0,len(tags),2)}
                elif k==3:kind=v
                elif k==4:geometry=packed(v)
            paths=[];path=[];x=y=0;i=0
            while i<len(geometry):
                command=geometry[i]&7;count=geometry[i]>>3;i+=1
                if command in (1,2):
                    for _ in range(count):
                        dx,dy=geometry[i:i+2];i+=2
                        x+=(dx>>1)^-(dx&1);y+=(dy>>1)^-(dy&1)
                        if command==1 and path:paths.append(path);path=[]
                        path.append((((tx+x/extent)/TILE_FACTOR-LEFT)*SCALE,((ty+y/extent)/TILE_FACTOR-TOP)*SCALE))
                elif command==7:
                    if path: paths.append(path);path=[]
                else:raise ValueError(command)
            if path:paths.append(path)
            result.append((name,props,kind,paths))
    return result

session=requests.Session()
session.headers['User-Agent']='WinterTrip2027 offline itinerary basemap'
metadata=ROOT/'dalian-map.json'
tile_template=(json.loads(metadata.read_text(encoding='utf-8'))['source'] if metadata.exists() else session.get('https://tiles.openfreemap.org/planet',timeout=30).json()['tiles'][0])
def fetch(tile):
    x,y=tile;cache=CACHE/f'{ZOOM}-{x}-{y}.pbf'
    if not cache.exists():
        r=session.get(tile_template.format(z=ZOOM,x=x,y=y),timeout=45);r.raise_for_status();cache.write_bytes(r.content)
    return decode_tile(cache.read_bytes(),x,y)

tiles=[(x,y) for y in range(math.floor(TOP*TILE_FACTOR),math.ceil((TOP+HEIGHT)*TILE_FACTOR)) for x in range(math.floor(LEFT*TILE_FACTOR),math.ceil((LEFT+WIDTH)*TILE_FACTOR))]
features=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    for batch in pool.map(fetch,tiles):features.extend(batch)
print(f'Decoded {len(tiles)} tiles, {len(features)} features',flush=True)
image=Image.new('RGB',(W,H),'#ebe9dc');draw=ImageDraw.Draw(image)

def polygon(paths,color):
    # MVT exterior rings are clockwise (positive area with screen y down).
    mask=Image.new('L',(W,H));md=ImageDraw.Draw(mask)
    for path in paths:
        if len(path)<3:continue
        area=sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(path,path[1:]+path[:1]))
        md.polygon(path,fill=255 if area>0 else 0)
    image.paste(color,(0,0,W,H),mask)

for layer in ['landcover','landuse','park','water','building']:
    for name,props,kind,paths in features:
        if name!=layer or kind!=3:continue
        cls=props.get('class','')
        color=None
        if layer=='water':color='#9fc6cc'
        elif layer=='park':color='#c3d3b4'
        elif layer=='building':color='#dddbc9'
        elif layer=='landcover':color={'wood':'#c3d3b4','grass':'#cddabd','scrub':'#d1d8be','sand':'#e3d8b7'}.get(cls)
        elif layer=='landuse':color={'forest':'#c3d3b4','grass':'#cddabd','cemetery':'#c3d3b4','industrial':'#dfddce','residential':'#e9e7da','commercial':'#e2dccd'}.get(cls)
        if color:polygon(paths,color)

for name,props,kind,paths in features:
    if name=='waterway' and kind==2:
        for path in paths:
            if len(path)>1:draw.line(path,fill='#9fc6cc',width=3)

roads=[f for f in features if f[0]=='transportation' and f[2]==2 and f[1].get('class') not in ['ferry','aerialway']]
def road_style(props):
    cls=props.get('class','')
    if cls in ['rail','transit']:return ('#aaa99e','#ebe9dc',4)
    width={'motorway':11,'trunk':10,'primary':8,'secondary':6,'tertiary':5,'minor':3,'service':2,'path':1,'track':1}.get(cls,2)
    return ('#c9c2ae','#fff9e5' if cls in ['motorway','trunk','primary','secondary'] else '#fffdf3',width)
for casing in [True,False]:
    for _,props,_,paths in roads:
        outer,inner,width=road_style(props)
        for path in paths:
            if len(path)>1:draw.line(path,fill=outer if casing else inner,width=width+2 if casing else width,joint='curve')

font_path='C:/Windows/Fonts/msyh.ttc'
font=ImageFont.truetype(font_path,27)
small=ImageFont.truetype(font_path,19)
big=ImageFont.truetype(font_path,39)
def xy(lat,lon):return (((lon+180)/360*8192-LEFT)*SCALE,((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*8192-TOP)*SCALE)
labels=[('沙河口区',38.931,121.572),('西岗区',38.943,121.609),('中山区',38.916,121.683),('星海湾',38.864,121.578),('黄海',38.828,121.684),('大连湾',38.951,121.694)]
for label,lat,lon in labels:
    draw.text(xy(lat,lon),label,font=big if label in ['黄海','大连湾'] else font,fill='#728779',stroke_width=3,stroke_fill='#f5f1e8',anchor='mm')
# Name a few main roads for orientation, leaving the itinerary marker labels to the UI.
for label,lat,lon in [('中山路',38.909,121.601),('滨海路',38.880,121.648),('人民路',38.927,121.655)]:
    draw.text(xy(lat,lon),label,font=small,fill='#7d8170',stroke_width=2,stroke_fill='#f5f1e8',anchor='mm')
image.save(ROOT/OUTPUT,quality=90,method=6)
if args.view=='full':
    (ROOT/'dalian-map.json').write_text(json.dumps({'left':LEFT,'top':TOP,'width':WIDTH,'height':HEIGHT,'pixels':[W,H],'zoom':13,'source':tile_template,'views':{key:{'file':v[0],'left':v[1],'top':v[2],'width':v[3],'height':v[4],'zoom':v[5]} for key,v in VIEWS.items()}},indent=2),encoding='utf-8')
print(f'Saved {OUTPUT} ({(ROOT/OUTPUT).stat().st_size} bytes)',flush=True)
