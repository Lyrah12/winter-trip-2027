"use strict";

const storageKey = "winter-trip-2027:checklist:v1";
function checklist(key, selector, counter, unit) {
  const checks = [...document.querySelectorAll("["+selector+"]")];
  let saved = {};
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "{}");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) saved = parsed;
  } catch { /* The checklist still works when storage is unavailable. */ }

  function updateProgress() {
    document.querySelector(counter).textContent = `${checks.filter(input => input.checked).length} / ${checks.length} ${unit}`;
  }

  for (const input of checks) {
    input.checked = saved[input.getAttribute(selector)] === true;
    input.addEventListener("change", () => {
      saved[input.getAttribute(selector)] = input.checked;
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch { /* Private mode or storage restrictions. */ }
      updateProgress();
    });
  }
  updateProgress();
}
checklist(storageKey, "data-task", "#check-progress", "已完成");
checklist("winter-trip-2027:packing:v1", "data-pack", "#packed", "已装好");

const dayLinks = [...document.querySelectorAll(".day-nav a")];
function markDay(id) {
  for (const link of dayLinks) {
    const active = link.hash === `#${id}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
markDay(/^#day[1-8]$/.test(location.hash) ? location.hash.slice(1) : "day1");
for (const link of dayLinks) link.addEventListener("click", () => markDay(link.hash.slice(1)));
if ("IntersectionObserver" in window) {
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    }
    const first = [...document.querySelectorAll(".day-card")].find(card => visible.has(card.id));
    if (first) markDay(first.id);
  }, { rootMargin: "-90px 0px -40% 0px", threshold: 0 });
  document.querySelectorAll(".day-card").forEach(card => observer.observe(card));
}

// Web Mercator tile coordinates at zoom 13, relative to (6900, 3040).
const stops = [
  ["沈阳北站",4.705,6.595,2,"11:33 抵达沈阳北站，先去放行李。"],
  ["西塔",4.15,6.96,2,"中午去西塔街区吃烤肉。"],
  ["北陵公园",4.598,5.643,2,"下午去公园滑冰。记得带手套。"],
  ["中街",5.209,7.153,3,"午饭备选，逛街吃小吃，也可以去吃韩餐。"],
  ["沈阳故宫",5.165,7.243,3,"下午参观，预留 2.5 至 3 小时。"],
  ["张学良旧居",5.211,7.365,3,"参观约 1 小时，入场时间以预约为准。"],
  ["小南天主教堂",5.086,7.485,3,"逛完旧居再去教堂，晚上吃烧烤。"],
  ["小河沿早市",5.492,7.508,4,"09:00 开始逛早市，留约 1 小时吃早餐。"],
  ["辽宁省博物馆",5.259,10.916,4,"上午参观，留足回市区拿行李和进站的时间。"],
  ["沈阳站",3.761,7.355,4,"15:37 乘 V716 去大连，注意区分沈阳站和沈阳北站。"]
];
// 津桥路与滂江街路口向西约 300 米，按小区标注。
const hotel = stops.length;
stops.push(["壹号公馆",5.836,7.035,2,"沈阳北站到站后先放行李，再去西塔。小区在大东区津桥路与滂江街路口以西约 300 米。"]);
const dayRoutes = [
  { day: 2, order: [0, hotel, 1, 2] },
  { day: 3, order: [3, 4, 5, 6] },
  { day: 4, order: [7, 8, 9] }
];
const routes = document.querySelector("#routes");
function drawRoutes(detail, left, top, width, height) {
  const svgNS = "http://www.w3.org/2000/svg";
  routes.replaceChildren();
  for (const {day, order} of dayRoutes) {
    if (day !== stops[selected][3] || (day === 3) !== detail) continue;
    const points = order.map(i => [(stops[i][1]-left)/width*1800, (stops[i][2]-top)/height*2268]);
    const group = document.createElementNS(svgNS, "g");
    group.setAttribute("class", `route-day-${day}`);
    const line = document.createElementNS(svgNS, "polyline");
    line.setAttribute("points", points.map(point => point.join(",")).join(" "));
    group.append(line);
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i-1];
      const dx = points[i][0]-x, dy = points[i][1]-y;
      const arrow = document.createElementNS(svgNS, "text");
      arrow.setAttribute("transform", `translate(${x+dx/2} ${y+dy/2}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`);
      arrow.setAttribute("text-anchor", "middle");
      arrow.setAttribute("dominant-baseline", "central");
      arrow.textContent = "＞＞＞";
      group.append(arrow);
    }
    routes.append(group);
  }
}
const pins = document.querySelector("#pins");
const directory = document.querySelector("#directory");
const zoom = document.querySelector("#zoom");
const base = document.querySelector(".sheet img");
const spot = document.querySelector("#spot");
const inOldTown = i => stops[i][3] === 3;
let selected = 0;
function placeButton(i, pin) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = pin ? "pin" : "place";
  button.dataset.index = i;
  const marker = i === hotel ? "住" : i+1;
  if (i === hotel) button.classList.add("hotel");
  button.setAttribute("aria-label", marker+" "+stops[i][0]);
  button.innerHTML = "<b>"+marker+"</b>"+(pin ? "" : stops[i][0]);
  if (pin && inOldTown(i)) button.dataset.name = stops[i][0];
  button.onclick = () => {
    selectStop(i);
    if (!pin && window.matchMedia("(max-width:740px)").matches) {
      document.querySelector(".sheet").scrollIntoView({block:"start"});
    }
  };
  return button;
}
function drawMap(detail) {
  const [left,top,width,height] = detail ? [4.9,7.02,.4,.504] : [2,5.15,5,6.3];
  base.src = detail ? "./oldtown.webp" : "./shenyang.webp";
  base.alt = detail ? "沈阳老城放大图" : "沈阳市区全图";
  zoom.textContent = detail ? "返回全图" : "放大老城";
  drawRoutes(detail, left, top, width, height);
  pins.replaceChildren();
  stops.forEach(([,x,y],i) => {
    if (inOldTown(i) !== detail) return;
    const pin = placeButton(i,true);
    pin.style.left = (x-left)/width*100+"%";
    pin.style.top = (y-top)/height*100+"%";
    pins.append(pin);
  });
  if (!detail) {
    const group = document.createElement("button");
    group.type = "button";
    group.className = "pin cluster";
    group.setAttribute("aria-label","放大老城，查看第 4 至 7 站");
    group.textContent = "4–7";
    group.onclick = () => selectStop(3);
    pins.append(group);
  }
}
function selectStop(i) {
  const redraw = !pins.childElementCount || stops[selected][3] !== stops[i][3];
  selected = i;
  if (redraw) drawMap(inOldTown(i));
  const [name,,,day,note] = stops[i];
  const key = document.querySelector(".route-key");
  key.className = `route-key route-day-${day}`;
  key.textContent = `01.${19+day} ＞＞＞ · 当前路线`;
  document.querySelectorAll("#map [data-index]").forEach(el => {
    el.setAttribute("aria-pressed",Number(el.dataset.index) === i);
  });
  spot.innerHTML = `<a href="#day${day}">01.${19+day} · 查看当天行程 ↘</a><h3>${name}</h3><p>${note}</p>`;
}
zoom.onclick = () => selectStop(inOldTown(selected) ? 0 : 3);
for (const day of [2,3,4]) {
  const group = document.createElement("div");
  group.innerHTML = `<h4>01.${19+day}　${["初见盛京","老城漫游","转往大连"][day-2]}</h4>`;
  stops.forEach((stop,i) => {
    if (stop[3] !== day || i === hotel) return;
    group.append(placeButton(i,false));
    if (i === 0) group.append(placeButton(hotel,false));
  });
  directory.append(group);
}
selectStop(0);
