"use strict";
const dalianHotels = {
  "sino": {
    "name": "融创壹号院（ONE SINO PARK）",
    "short": "融创壹号院",
    "coordinate": [
      38.927,
      121.637
    ],
    "dates": "01.23—01.25 · 前两晚",
    "note": "大连站／中山广场附近。按提供片区示意，具体楼栋入口待确认。",
    "badge": "住①",
    "day": 5
  },
  "once": {
    "name": "the once · 那片海海景民宿",
    "short": "那片海海景民宿",
    "coordinate": [
      38.889,
      121.585
    ],
    "dates": "01.25—01.27 · 后两晚",
    "note": "星海广场附近。按提供片区示意，具体楼栋入口待确认。",
    "badge": "住②",
    "day": 7
  }
};
const dalianDays = [
  {
    "day": 5,
    "title": "从渔港到东港，把海风装进口袋",
    "theme": "菱角湾 · 东港",
    "stops": [
      [
        "融创壹号院（ONE SINO PARK）",
        "出发",
        [
          38.927,
          121.637
        ],
        "01.23—01.25 · 前两晚。大连站／中山广场附近。按提供片区示意，具体楼栋入口待确认。"
      ],
      [
        "菱角湾",
        "10km · 车程25min／地铁1h",
        [
          38.867,
          121.667
        ],
        ""
      ],
      [
        "渔人码头",
        "2.4km · 车程5min",
        [
          38.872,
          121.678
        ],
        ""
      ],
      [
        "海之韵公园西南门",
        "5.9km · 车程10min",
        [
          38.893,
          121.711
        ],
        "按手写计划从西南门进入，具体入口请在导航中核对。"
      ],
      [
        "港东五街",
        "2.9km · 车程6min",
        [
          38.924,
          121.7
        ],
        ""
      ],
      [
        "威尼斯水城",
        "1.3km · 步行19min",
        [
          38.923,
          121.683
        ],
        ""
      ],
      [
        "东港音乐喷泉广场",
        "1.8km · 步行29min",
        [
          38.927,
          121.673
        ],
        "冬季喷泉是否开放、当日场次待确认。"
      ],
      [
        "融创壹号院（ONE SINO PARK）",
        "4km · 车程10min",
        [
          38.927,
          121.637
        ],
        "01.23—01.25 · 前两晚。大连站／中山广场附近。按提供片区示意，具体楼栋入口待确认。"
      ]
    ]
  },
  {
    "day": 6,
    "title": "老街、电车，再搬到海边住",
    "theme": "城市漫游 · 换酒店",
    "stops": [
      [
        "融创壹号院（ONE SINO PARK）",
        "出发",
        [
          38.927,
          121.637
        ],
        "01.23—01.25 · 前两晚。大连站／中山广场附近。按提供片区示意，具体楼栋入口待确认。"
      ],
      [
        "俄罗斯风情街",
        "714m · 步行10min",
        [
          38.93,
          121.635
        ],
        ""
      ],
      [
        "中山广场",
        "987m · 步行16min",
        [
          38.922,
          121.643
        ],
        ""
      ],
      [
        "201路有轨电车（可选）",
        "901m · 步行15min",
        null,
        "图中未注明上车站点；体验电车后去南山风情街：3.2km，车程13min。"
      ],
      [
        "南山风情街",
        "从中山广场直达：1.2km · 步行19min",
        [
          38.914,
          121.653
        ],
        "可跳过电车，直接从中山广场步行前往。"
      ],
      [
        "东关街",
        "4km · 约13min（图中未注明交通方式）",
        [
          38.926,
          121.616
        ],
        ""
      ],
      [
        "西安路",
        "3.2km · 车程11min／公交28min",
        [
          38.918,
          121.583
        ],
        "逛街、滑冰；滑冰场具体地点与费用待确认。"
      ],
      [
        "融创壹号院（ONE SINO PARK）",
        "5.4km · 车程13min／公交45min",
        [
          38.927,
          121.637
        ],
        "返回融创壹号院取行李，再前往那片海海景民宿办理入住。"
      ],
      [
        "the once · 那片海海景民宿",
        "10km · 车程21min／地铁1h12min",
        [
          38.889,
          121.585
        ],
        "01.25—01.27 · 后两晚。星海广场附近。按提供片区示意，具体楼栋入口待确认。"
      ]
    ]
  },
  {
    "day": 7,
    "title": "沿着海岸，慢慢走一整天",
    "theme": "星海 · 山海步道",
    "stops": [
      [
        "the once · 那片海海景民宿",
        "出发",
        [
          38.889,
          121.585
        ],
        "01.25—01.27 · 后两晚。星海广场附近。按提供片区示意，具体楼栋入口待确认。"
      ],
      [
        "黑石礁公园",
        "2.7km · 车程9min／地铁23min",
        [
          38.868,
          121.554
        ],
        ""
      ],
      [
        "星海广场",
        "3.8km · 车程9min／地铁31min",
        [
          38.879,
          121.585
        ],
        ""
      ],
      [
        "莲花山观景台",
        "3.2km · 车程8min",
        [
          38.875,
          121.612
        ],
        ""
      ],
      [
        "跨海大桥观景点",
        "1.2km · 步行28min",
        null,
        "具体观景点位置待确认。"
      ],
      [
        "银沙滩",
        "620m · 步行12min",
        [
          38.862,
          121.617
        ],
        ""
      ],
      [
        "付家庄公园",
        "716m · 步行11min",
        [
          38.866,
          121.629
        ],
        ""
      ],
      [
        "小岗海滩",
        "1.6km · 车程4min／步行25min",
        null,
        "按手写地名记录，具体定位待确认。"
      ]
    ]
  },
  {
    "day": 8,
    "title": "带着海风，坐上回程的列车",
    "theme": "大连 → 济南",
    "stops": [
      [
        "the once · 那片海海景民宿",
        "退房、取行李",
        [
          38.889,
          121.585
        ],
        "01.25—01.27 · 后两晚。星海广场附近。按提供片区示意，具体楼栋入口待确认。退房后预留前往大连站与进站的时间。"
      ],
      [
        "大连站",
        "10:57 · N93 发车",
        [
          38.925,
          121.632
        ],
        "1月27日10:57 大连 → 1月28日02:21 济南，票价156.5元。注意是大连站。"
      ]
    ]
  }
];

const dalianViews = {
  full:{name:"大连全图",left:6861.15,top:3132.05,width:5.25,height:4.2},
  east:{name:"东港 · 虎滩",left:6863.43,top:3132.5,width:3.1875,height:2.55},
  center:{name:"市中心",left:6862.25,top:3132.3,width:2.4,height:1.92},
  coast:{name:"星海 · 滨海",left:6861.6,top:3133.7,width:2.65,height:2.12}
};
const dalianExtent = dalianViews.full;
const dalianColors = {5:"#2b5147",6:"#91512f",7:"#365f91",8:"#8b485e"};
const dalianDayViews = {5:"east",6:"center",7:"coast",8:"full"};
let dalianDay=5, dalianSelected=0, dalianView="full";

function dalianSearch(name) {
  return "https://uri.amap.com/search?keyword="+encodeURIComponent("大连 "+name)+"&city=大连&view=map";
}
function renderDalianSpot(name,journey,note,day) {
  const panel=document.querySelector("#dalian-spot");panel.replaceChildren();
  const link=document.createElement("a");link.href="#day"+day;link.textContent=`01.${19+day} · 查看当天行程 ↘`;
  const heading=document.createElement("h3");heading.textContent=name;
  const description=document.createElement("p");description.textContent=journey+(note?"。"+note:"");
  const navigation=document.createElement("a");navigation.href=dalianSearch(name.replace("（可选）",""));
  navigation.target="_blank";navigation.rel="noopener noreferrer";navigation.textContent="在高德地图中搜索 ↗";
  panel.append(link,heading,description,navigation);
}
function selectDalianStop(index,{autoView=true}={}) {
  dalianSelected=index;
  const [name,journey,coordinate,note]=dalianDays.find(day=>day.day===dalianDay).stops[index];
  renderDalianSpot(name,journey,note,dalianDay);
  if(autoView && coordinate && !inDalianView(coordinate,dalianView)) setDalianView("full");
  refreshDalianSelection();
}
function selectDalianHotel(key) {
  const hotel=dalianHotels[key];
  const plan=dalianDays.find(day=>day.day===dalianDay);
  const index=plan.stops.findIndex(stop=>stop[0]===hotel.name);
  if(index>=0) {selectDalianStop(index);return;}
  dalianSelected="hotel:"+key;
  renderDalianSpot(hotel.name,hotel.dates,hotel.note,hotel.day);
  if(!inDalianView(hotel.coordinate,dalianView)) setDalianView(key==="sino"?"center":"coast");
  refreshDalianSelection();
}
function refreshDalianSelection() {
  const plan=dalianDays.find(day=>day.day===dalianDay);
  const name=typeof dalianSelected==="number"?plan.stops[dalianSelected][0]:null;
  document.querySelectorAll("#dalian-order button").forEach((button,i)=>button.setAttribute("aria-pressed",String(i===dalianSelected)));
  document.querySelectorAll("[data-dalian-index]").forEach(button=>button.setAttribute("aria-pressed",String(Number(button.dataset.dalianIndex)===dalianSelected)));
  document.querySelectorAll("[data-dalian-hotel]").forEach(button=>{
    const key=button.dataset.dalianHotel;
    button.setAttribute("aria-pressed",String(name===dalianHotels[key].name || dalianSelected==="hotel:"+key));
  });
}
function projectDalian([lat,lon],view=dalianView) {
  const extent=dalianViews[view];
  const x=(lon+180)/360*8192,y=(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*8192;
  return [(x-extent.left)/extent.width*1800,(y-extent.top)/extent.height*1440];
}
function inDalianView(coordinate,view) {
  const [x,y]=projectDalian(coordinate,view);return x>30 && x<1770 && y>30 && y<1410;
}
function drawDalianOverview(day) {
  const svg=document.querySelector("#dalian-routes"),pins=document.querySelector("#dalian-pins");
  svg.replaceChildren();pins.replaceChildren();svg.style.cssText=`color:${dalianColors[day.day]}`;
  const points=day.stops.map(stop=>stop[2]?projectDalian(stop[2]):null);
  for(let i=1;i<points.length;i++) if(points[i-1] && points[i]) appendRouteSegment(svg,points[i-1],points[i],{width:1800,height:1440,points});
  const markers=[];
  for(const [key,hotel] of Object.entries(dalianHotels)) markers.push({hotel:key,name:hotel.name,coordinate:hotel.coordinate});
  day.stops.forEach(([name,,coordinate],index)=>{
    if(coordinate && !Object.values(dalianHotels).some(hotel=>hotel.name===name)) markers.push({index,name,coordinate});
  });
  const placed=[];
  for(const marker of markers) {
    if(!inDalianView(marker.coordinate,dalianView)) continue;
    const [x,y]=projectDalian(marker.coordinate);
    const offsets=[[0,0],[-135,0],[135,0],[0,-135],[0,135],[-105,-105],[105,105]];
    const [ox,oy]=offsets.find(([dx,dy])=>x+dx>90 && x+dx<1710 && y+dy>90 && y+dy<1350 && placed.every(p=>Math.hypot(p[0]-x-dx,p[1]-y-dy)>135)) || [0,0];
    placed.push([x+ox,y+oy]);
    if(ox || oy) {
      const leader=document.createElementNS("http://www.w3.org/2000/svg","line");
      for(const [key,val] of Object.entries({x1:x,y1:y,x2:x+ox,y2:y+oy,class:"marker-leader"})) leader.setAttribute(key,val);
      svg.append(leader);
    }
    const pin=document.createElement("button");pin.type="button";pin.className="pin";
    pin.style.cssText=`--day-color:${dalianColors[day.day]};left:${(x+ox)/18}%;top:${(y+oy)/14.4}%`;
    pin.title=marker.name;
    if(marker.hotel) {
      const hotel=dalianHotels[marker.hotel];pin.classList.add("stay-pin");pin.dataset.dalianHotel=marker.hotel;
      pin.dataset.label=hotel.short;pin.textContent=hotel.badge;pin.setAttribute("aria-label",hotel.badge+" "+hotel.name+"（片区示意）");
      pin.onclick=()=>selectDalianHotel(marker.hotel);
    } else {
      pin.dataset.dalianIndex=marker.index;pin.textContent=marker.index+1;
      pin.setAttribute("aria-label",`${marker.index+1} ${marker.name}`);pin.onclick=()=>selectDalianStop(marker.index);
    }
    pins.append(pin);
  }
  refreshDalianSelection();
}
function setDalianView(view) {
  if(!dalianViews[view]) return;
  dalianView=view;
  for(const key of Object.keys(dalianViews)) {
    document.querySelector("#dalian-image-"+key).hidden=key!==view;
    document.querySelector("#dalian-view-"+key).setAttribute("aria-pressed",String(key===view));
  }
  document.querySelector("#dalian-map-caption").textContent=dalianViews[view].name+" · 离线底图";
  drawDalianOverview(dalianDays.find(day=>day.day===dalianDay));
}
function selectDalianDay(day,changeView=true) {
  dalianDay=day;dalianSelected=0;
  const plan=dalianDays.find(item=>item.day===day);
  document.querySelectorAll("[data-dalian-day]").forEach(button=>button.setAttribute("aria-pressed",String(Number(button.dataset.dalianDay)===day)));
  const order=document.querySelector("#dalian-order");order.replaceChildren();
  plan.stops.forEach(([name,journey],index)=>{
    const item=document.createElement("li"),button=document.createElement("button"),detail=document.createElement("small");
    button.type="button";button.textContent=name;button.onclick=()=>selectDalianStop(index);detail.textContent=journey;
    item.append(button,detail);order.append(item);
  });
  setDalianView(changeView?dalianDayViews[day]:dalianView);selectDalianStop(0,{autoView:false});
}
function showTripCity(city) {
  const dalian=city==="dalian";
  document.querySelector("#shenyang-atlas").hidden=dalian;document.querySelector("#dalian-atlas").hidden=!dalian;
  document.querySelector(".map-legend").hidden=dalian;
  document.querySelector("#city-shenyang").setAttribute("aria-pressed",String(!dalian));document.querySelector("#city-dalian").setAttribute("aria-pressed",String(dalian));
}
document.querySelector("#city-shenyang").onclick=()=>showTripCity("shenyang");
document.querySelector("#city-dalian").onclick=()=>showTripCity("dalian");
for(const day of dalianDays) {
  const button=document.createElement("button");button.type="button";
  button.dataset.dalianDay=day.day;button.style.cssText=`--day-color:${dalianColors[day.day]}`;button.textContent=`01.${19+day.day} · Day ${day.day}`;
  button.onclick=()=>selectDalianDay(day.day);document.querySelector(".dalian-days").append(button);
}
for(const key of Object.keys(dalianViews)) document.querySelector("#dalian-view-"+key).onclick=()=>setDalianView(key);
for(const [key,hotel] of Object.entries(dalianHotels)) {
  const button=document.createElement("button");button.type="button";button.dataset.dalianHotel=key;
  const title=document.createElement("strong");title.textContent=hotel.badge+" "+hotel.short;
  const note=document.createElement("small");note.textContent=hotel.dates;
  button.append(title,note);button.onclick=()=>selectDalianHotel(key);document.querySelector("#dalian-stays").append(button);
}
selectDalianDay(5,false);
