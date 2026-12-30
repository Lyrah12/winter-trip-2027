"use strict";
const dalianDays = [
  {
    "day": 5,
    "title": "从渔港到东港，把海风装进口袋",
    "theme": "菱角湾 · 东港",
    "stops": [
      [
        "酒店",
        "出发",
        null,
        "具体酒店与入口待确认。"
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
        "酒店",
        "4km · 车程10min",
        null,
        "返回酒店。"
      ]
    ]
  },
  {
    "day": 6,
    "title": "老街、电车，再搬到海边住",
    "theme": "城市漫游 · 换酒店",
    "stops": [
      [
        "酒店",
        "出发",
        null,
        "具体酒店与入口待确认。"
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
        "酒店",
        "5.4km · 车程13min／公交45min",
        null,
        "回原酒店取行李。"
      ],
      [
        "星海广场附近酒店",
        "10km · 车程21min／地铁1h12min",
        null,
        "转往星海广场附近酒店，具体酒店待定。"
      ]
    ]
  },
  {
    "day": 7,
    "title": "沿着海岸，慢慢走一整天",
    "theme": "星海 · 山海步道",
    "stops": [
      [
        "酒店",
        "出发",
        null,
        "星海广场附近，具体酒店待定。"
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
        "星海广场附近酒店",
        "退房、取行李",
        null,
        "预留前往大连站与进站的时间。"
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

const dalianExtent = {left:6861.15,top:3132.05,width:5.25,height:4.2};
const dalianColors = {5:"#2b5147",6:"#91512f",7:"#365f91",8:"#8b485e"};
let dalianDay = 5;
let dalianSelected = 0;

function dalianSearch(name) {
  return "https://uri.amap.com/search?keyword=" + encodeURIComponent("大连 " + name) + "&city=大连&view=map";
}
function selectDalianStop(index) {
  dalianSelected = index;
  const [name, journey,, note] = dalianDays.find(day => day.day === dalianDay).stops[index];
  const panel = document.querySelector("#dalian-spot");
  panel.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = name;
  const description = document.createElement("p");
  description.textContent = journey + (note ? "。" + note : "");
  const itinerary = document.createElement("a");
  itinerary.href = "#day" + dalianDay;
  itinerary.textContent = `01.${19+dalianDay} · 查看当天行程 ↘`;
  panel.append(itinerary, heading, description);
  if (!name.includes("酒店")) {
    const navigation = document.createElement("a");
    navigation.href = dalianSearch(name.replace("（可选）", ""));
    navigation.target = "_blank";
    navigation.rel = "noopener noreferrer";
    navigation.textContent = "在高德地图中搜索 ↗";
    panel.append(navigation);
  }
  document.querySelectorAll("#dalian-order button").forEach((button,i) => button.setAttribute("aria-pressed",String(i === index)));
  document.querySelectorAll("[data-dalian-index]").forEach(button => button.setAttribute("aria-pressed",String(Number(button.dataset.dalianIndex) === index)));
}

function projectDalian([lat,lon]) {
  const x=(lon+180)/360*8192;
  const y=(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*8192;
  return [(x-dalianExtent.left)/dalianExtent.width*1800,(y-dalianExtent.top)/dalianExtent.height*1440];
}
function drawDalianOverview(day) {
  const svg=document.querySelector("#dalian-routes");
  const pins=document.querySelector("#dalian-pins");
  const ns="http://www.w3.org/2000/svg";
  svg.replaceChildren();pins.replaceChildren();
  svg.style.cssText=`color:${dalianColors[day.day]}`;
  let previous=null;
  day.stops.forEach(([name,,coordinate],index)=>{
    if (!coordinate) { previous=null;return; }
    const [x,y]=projectDalian(coordinate);
    if(previous) {
      const line=document.createElementNS(ns,"polyline");
      line.setAttribute("points",`${previous[0]},${previous[1]} ${x},${y}`);
      svg.append(line);
      const arrow=document.createElementNS(ns,"text");
      arrow.setAttribute("transform",`translate(${(previous[0]+x)/2} ${(previous[1]+y)/2}) rotate(${Math.atan2(y-previous[1],x-previous[0])*180/Math.PI})`);
      arrow.setAttribute("text-anchor","middle");arrow.setAttribute("dominant-baseline","central");
      arrow.textContent="＞＞＞";svg.append(arrow);
    }
    previous=[x,y];
    const pin=document.createElement("button");
    pin.type="button";pin.className="pin";
    pin.dataset.dalianIndex=index;pin.dataset.day=day.day;
    pin.style.cssText=`--day-color:${dalianColors[day.day]};left:${x/1800*100}%;top:${y/1440*100}%`;
    pin.setAttribute("aria-label",`${index+1} ${name}`);
    pin.title=name;pin.textContent=index+1;
    pin.onclick=()=>selectDalianStop(index);pins.append(pin);
  });
}

function selectDalianDay(day) {
  dalianDay=day;
  const plan=dalianDays.find(item=>item.day===day);
  document.querySelectorAll("[data-dalian-day]").forEach(button=>button.setAttribute("aria-pressed",String(Number(button.dataset.dalianDay)===day)));
  const order=document.querySelector("#dalian-order");order.replaceChildren();
  plan.stops.forEach(([name,journey],index)=>{
    const item=document.createElement("li");
    const button=document.createElement("button");button.type="button";
    button.textContent=name;button.onclick=()=>selectDalianStop(index);
    const detail=document.createElement("small");detail.textContent=journey;
    item.append(button,detail);order.append(item);
  });
  drawDalianOverview(plan);selectDalianStop(0);
}
function showTripCity(city) {
  const dalian=city==="dalian";
  document.querySelector("#shenyang-atlas").hidden=dalian;
  document.querySelector("#dalian-atlas").hidden=!dalian;
  document.querySelector(".map-legend").hidden=dalian;
  document.querySelector("#city-shenyang").setAttribute("aria-pressed",String(!dalian));
  document.querySelector("#city-dalian").setAttribute("aria-pressed",String(dalian));
}
document.querySelector("#city-shenyang").onclick=()=>showTripCity("shenyang");
document.querySelector("#city-dalian").onclick=()=>showTripCity("dalian");
for(const day of dalianDays) {
  const button=document.createElement("button");button.type="button";
  button.dataset.dalianDay=day.day;button.style.cssText=`--day-color:${dalianColors[day.day]}`;
  button.textContent=`01.${19+day.day} · Day ${day.day}`;
  button.onclick=()=>selectDalianDay(day.day);
  document.querySelector(".dalian-days").append(button);
}
selectDalianDay(5);
