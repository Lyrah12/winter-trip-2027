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

let dalianDay = 5;
let dalianSelected = 0;
let dalianMap = null;
let dalianLayer = null;
let dalianLoading = null;
const dalianColors = {5: "#2b5147", 6: "#91512f", 7: "#365f91", 8: "#8b485e"};
const dalianStatus = document.querySelector("#dalian-map-status");

function dalianSearch(name) {
  return "https://uri.amap.com/search?keyword=" + encodeURIComponent("大连 " + name) + "&city=大连&view=map";
}
function selectDalianStop(index) {
  dalianSelected = index;
  const [name, journey, coordinate, note] = dalianDays.find(day => day.day === dalianDay).stops[index];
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
  if (coordinate && dalianMap) dalianMap.panTo(coordinate);
  document.querySelectorAll("#dalian-order button").forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
}

function drawDalianOverview(day) {
  const svg = document.querySelector("#dalian-overview");
  const ns = "http://www.w3.org/2000/svg";
  svg.replaceChildren();
  const add = (name, attrs, content) => {
    const el = document.createElementNS(ns, name);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (content) el.textContent = content;
    svg.append(el);
    return el;
  };
  const project = ([lat, lon]) => [(lon-121.53)/.22*680+60, (38.95-lat)/.11*560+60];
  for (let i=0; i<7; i++) {
    add("line", {x1:60+i*110,y1:60,x2:60+i*110,y2:620,stroke:"#d5d6c7"});
    add("line", {x1:60,y1:60+i*90,x2:740,y2:60+i*90,stroke:"#d5d6c7"});
  }
  add("text",{x:36,y:30,fill:"#65755e","font-size":18},`01.${19+day.day} · 大连方位示意（无底图）`);
  add("text",{x:710,y:655,fill:"#65755e","font-size":18},"↑ N");
  let previous = null;
  day.stops.forEach(([name,,coordinate], index) => {
    if (!coordinate) { previous = null; return; }
    const [x,y] = project(coordinate);
    if (previous) {
      add("line",{x1:previous[0],y1:previous[1],x2:x,y2:y,stroke:dalianColors[day.day],"stroke-width":3,"stroke-dasharray":"7 6"});
      add("text",{x:(previous[0]+x)/2,y:(previous[1]+y)/2,fill:dalianColors[day.day],"font-size":14,transform:`rotate(${Math.atan2(y-previous[1],x-previous[0])*180/Math.PI} ${(previous[0]+x)/2} ${(previous[1]+y)/2})`},"＞＞");
    }
    previous = [x,y];
    const circle = add("circle",{cx:x,cy:y,r:14,fill:dalianColors[day.day],stroke:"#fff", "stroke-width":2});
    const number = add("text",{x,y:y+5,fill:"#fff","text-anchor":"middle","font-size":14},String(index+1));
    [circle,number].forEach(el => {el.style.cursor="pointer";el.onclick=()=>selectDalianStop(index);});
    add("text",{x:x+19,y:y-15,fill:"#2b5147","font-size":15,"paint-order":"stroke",stroke:"#f5f1e8","stroke-width":4},name);
  });
}

function drawDalianLive(day) {
  if (!dalianMap) return;
  const L = window.L;
  dalianLayer.clearLayers();
  let previous = null;
  const coordinates = [];
  day.stops.forEach(([name,,coordinate], index) => {
    if (!coordinate) { previous = null; return; }
    coordinates.push(coordinate);
    if (previous) {
      L.polyline([previous, coordinate], {color:dalianColors[day.day],weight:3,dashArray:"7 7"}).addTo(dalianLayer);
      const angle = Math.atan2(-(coordinate[0]-previous[0]), (coordinate[1]-previous[1])*Math.cos(coordinate[0]*Math.PI/180))*180/Math.PI;
      L.marker([(previous[0]+coordinate[0])/2,(previous[1]+coordinate[1])/2], {
        interactive:false,
        icon:L.divIcon({className:"dalian-direction",html:`<span style="color:${dalianColors[day.day]};transform:rotate(${angle}deg)">＞＞</span>`,iconSize:[36,20],iconAnchor:[18,10]})
      }).addTo(dalianLayer);
    }
    const label = document.createElement("span");
    label.textContent = `${index+1}. ${name}`;
    L.marker(coordinate,{icon:L.divIcon({className:"dalian-marker",html:`<b style="background:${dalianColors[day.day]}">${index+1}</b>`,iconSize:[28,28],iconAnchor:[14,14]}),title:name})
      .addTo(dalianLayer).bindTooltip(label).on("click",()=>selectDalianStop(index));
    previous = coordinate;
  });
  dalianMap.invalidateSize();
  if (coordinates.length > 1) dalianMap.fitBounds(coordinates,{padding:[32,32],maxZoom:14});
  else if (coordinates.length) dalianMap.setView(coordinates[0],14);
}

function selectDalianDay(day) {
  dalianDay = day;
  const plan = dalianDays.find(item => item.day === day);
  document.querySelectorAll("[data-dalian-day]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.dalianDay) === day)));
  const order = document.querySelector("#dalian-order");
  order.replaceChildren();
  plan.stops.forEach(([name,journey],index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.onclick = () => selectDalianStop(index);
    const detail = document.createElement("small");
    detail.textContent = journey;
    item.append(button,detail);
    order.append(item);
  });
  drawDalianOverview(plan);
  drawDalianLive(plan);
  selectDalianStop(0);
}

function loadDalianMap() {
  if (dalianLoading) return dalianLoading;
  dalianLoading = new Promise(resolve => {
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.append(style);
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => {
      if (!window.L) { script.onerror(); resolve(); return; }
      const surface = document.createElement("div");
      surface.id = "dalian-live-map";
      surface.style.cssText = "position:absolute;inset:0;border-radius:6px;visibility:hidden";
      document.querySelector("#dalian-map").append(surface);
      const L = window.L;
      dalianMap = L.map(surface,{scrollWheelZoom:false}).setView([38.91,121.64],12);
      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
        maxZoom:19,
        attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(dalianMap);
      tiles.once("tileload",()=>{
        surface.style.visibility="visible";
        document.querySelector("#dalian-overview").setAttribute("hidden", "");
        dalianStatus.textContent="在线底图 © OpenStreetMap · 虚线表示游览顺序";
      });
      tiles.on("tileerror",()=>{dalianStatus.textContent="部分底图加载失败，可使用路线清单或打开高德地图搜索。";});
      dalianLayer = L.layerGroup().addTo(dalianMap);
      drawDalianLive(dalianDays.find(day => day.day === dalianDay));
      resolve();
    };
    script.onerror = () => { dalianStatus.textContent="在线底图暂不可用，显示方位示意；可打开高德地图搜索。";resolve(); };
    document.head.append(script);
  });
  return dalianLoading;
}

function showTripCity(city) {
  const dalian = city === "dalian";
  document.querySelector("#shenyang-atlas").hidden = dalian;
  document.querySelector("#dalian-atlas").hidden = !dalian;
  document.querySelector("#city-shenyang").setAttribute("aria-pressed", String(!dalian));
  document.querySelector("#city-dalian").setAttribute("aria-pressed", String(dalian));
  if (dalian) { if (dalianMap) dalianMap.invalidateSize();loadDalianMap(); }
}
document.querySelector("#city-shenyang").onclick = () => showTripCity("shenyang");
document.querySelector("#city-dalian").onclick = () => showTripCity("dalian");
for (const day of dalianDays) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.dalianDay = day.day;
  button.textContent = `01.${19+day.day} · Day ${day.day}`;
  button.onclick = () => selectDalianDay(day.day);
  document.querySelector(".dalian-days").append(button);
}
document.querySelectorAll("[data-map-day]").forEach(link => link.addEventListener("click",()=>{
  selectDalianDay(Number(link.dataset.mapDay));
  showTripCity("dalian");
}));
selectDalianDay(5);
