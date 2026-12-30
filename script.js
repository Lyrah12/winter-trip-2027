"use strict";

const mapDayColors = {2:"#2b5147",3:"#91512f",4:"#365f91"};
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
markDay(/^#day[1-9]$/.test(location.hash) ? location.hash.slice(1) : "day1");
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
  ["北陵公园",4.598,5.643,2,"下午去公园滑冰，晚上返回壹号公馆休息。"],
  ["中街",5.209,7.153,3,"午饭备选，逛街吃小吃，也可以去吃韩餐。"],
  ["沈阳故宫",5.165,7.243,3,"下午参观，预留 2.5 至 3 小时。"],
  ["张学良旧居",5.211,7.365,3,"参观约 1 小时，入场时间以预约为准。"],
  ["小南天主教堂",5.086,7.485,3,"逛完旧居再去教堂，晚饭去一顿烧烤（奉天街店），饭后回壹号公馆。"],
  ["小河沿早市",5.492,7.508,4,"09:00 开始逛早市，留约 1 小时吃早餐。"],
  ["辽宁省博物馆",5.259,10.916,4,"上午参观，留足回市区拿行李和进站的时间。"],
  ["沈阳站",3.761,7.355,4,"15:37 乘 V716 去大连，注意区分沈阳站和沈阳北站。"]
];
// 津桥路与滂江街路口向西约 300 米，按小区标注。
const hotel = stops.length;
stops.push(["壹号公馆",5.836,7.035,2,"沈阳北站到站后先放行李，再去西塔。小区在大东区津桥路与滂江街路口以西约 300 米。"]);
const dinner = stops.length;
stops.push(["一顿烧烤（奉天街店）",null,null,3,"01.22 晚饭，逛完小南天主教堂后前往，饭后返回壹号公馆。门店定位待补充。"]);
const dayRoutes = [
  { day: 2, order: [0, hotel, 1, 2, hotel] },
  { day: 3, order: [hotel, 3, 4, 5, 6, dinner, hotel] },
  { day: 4, order: [hotel, 7, 8, hotel, 9] }
];
const routes = document.querySelector("#routes");
// Geometric chevrons stay readable without text rotation or font differences.
function appendRouteSegment(group, from, to, {width=1800,height=2268,points=[]}={}) {
  const ns="http://www.w3.org/2000/svg";
  const dx=to[0]-from[0],dy=to[1]-from[1],length=Math.hypot(dx,dy);
  if (length<1) return;
  const ux=dx/length,uy=dy/length;
  const gap=Math.min(60,length*.2);
  const start=[from[0]+ux*gap,from[1]+uy*gap];
  const end=[to[0]-ux*gap,to[1]-uy*gap];
  const line=document.createElementNS(ns,"polyline");
  line.setAttribute("points",`${start[0]},${start[1]} ${end[0]},${end[1]}`);
  line.setAttribute("class","route-segment");
  group.append(line);
  if(length<200) return;
  const position=[.55,.38,.72].map(t=>[from[0]+dx*t,from[1]+dy*t]).find(([x,y])=>
    x>70 && x<width-70 && y>70 && y<height-70 && points.every(p=>!p || Math.hypot(p[0]-x,p[1]-y)>100));
  if(!position) return;
  for(const style of ["route-arrow-halo","route-arrow"]) {
    const arrow=document.createElementNS(ns,"path");
    arrow.setAttribute("d","M -20 -13 L 0 0 L -20 13");
    arrow.setAttribute("class",style);
    arrow.setAttribute("transform",`translate(${position[0]} ${position[1]}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`);
    group.append(arrow);
  }
}
function drawRoutes(detail, left, top, width, height) {
  const svgNS = "http://www.w3.org/2000/svg";
  routes.replaceChildren();
  for (const {day, order} of dayRoutes) {
    if (day !== selectedDay) continue;
    const points = order.map(i => stops[i][1] === null ? null : [(stops[i][1]-left)/width*1800, (stops[i][2]-top)/height*2268]);
    const group = document.createElementNS(svgNS, "g");
    group.setAttribute("class", `route-day-${day}`);
    for (let i = 1; i < points.length; i++) {
      // Leave gaps at unlocated stops instead of inventing a restaurant location.
      if (!points[i-1] || !points[i]) continue;
      appendRouteSegment(group,points[i-1],points[i],{points});
    }
    routes.append(group);
  }
}
const pins = document.querySelector("#pins");
const directory = document.querySelector("#directory");
const zoom = document.querySelector("#zoom");
const mapImages = [document.querySelector("#map-city"), document.querySelector("#map-detail")];
// Decode both eager-loaded images once and keep them mounted for instant reuse.
const mapReady = mapImages.map(img => img.decode ? img.decode().catch(() => {}) : Promise.resolve());
const spot = document.querySelector("#spot");
const inOldTown = i => stops[i][3] === 3 && i !== dinner;
let selected = 0;
let selectedDay = 2;
let detailView = false;
let mapRequest = 0;
function placeButton(i, pin, day = selectedDay) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = pin ? "pin" : "place";
  button.dataset.index = i;
  button.dataset.day = day;
  button.style.cssText = `--day-color:${mapDayColors[day]}`;
  button.setAttribute("aria-pressed", String(i === selected && day === selectedDay));
  const marker = i === hotel ? "住" : i === dinner ? "食" : i+1;
  if (i === hotel) button.classList.add("hotel");
  button.setAttribute("aria-label", marker+" "+stops[i][0]);
  button.innerHTML = "<b>"+marker+"</b>"+(pin ? "" : stops[i][0]);
  if (pin && inOldTown(i)) button.dataset.name = stops[i][0];
  button.onclick = () => {
    selectStop(i, day);
    if (!pin && window.matchMedia("(max-width:740px)").matches) {
      document.querySelector(".sheet").scrollIntoView({block:"start"});
    }
  };
  return button;
}
async function drawMap(detail) {
  detailView = detail;
  const request = ++mapRequest;
  await mapReady[Number(detail)];
  if (request !== mapRequest) return;
  const [left,top,width,height] = detail ? [4.9,7.02,.4,.504] : [2,5.15,5,6.3];
  mapImages[0].hidden = detail;
  mapImages[1].hidden = !detail;
  zoom.textContent = detail ? "返回全图" : "放大老城";
  zoom.setAttribute("aria-pressed", String(detail));
  drawRoutes(detail, left, top, width, height);
  pins.replaceChildren();
  stops.forEach(([,x,y],i) => {
    if (x === null) return;
    if (inOldTown(i) !== detail) return;
    const pin = placeButton(i,true,i === hotel ? selectedDay : stops[i][3]);
    pin.setAttribute("aria-pressed", String(i === selected));
    pin.style.left = (x-left)/width*100+"%";
    pin.style.top = (y-top)/height*100+"%";
    pins.append(pin);
  });
  if (!detail) {
    const group = document.createElement("button");
    group.type = "button";
    group.className = "pin cluster";
    group.style.cssText = `--day-color:${mapDayColors[3]}`;
    group.setAttribute("aria-label","放大老城，查看第 4 至 7 站");
    group.textContent = "4–7";
    group.onclick = () => selectStop(3, 3);
    pins.append(group);
  }
}
function selectStop(i, day = stops[i][3]) {
  selected = i;
  selectedDay = day;
  drawMap(inOldTown(i));
  const [name,,,,note] = stops[i];
  const key = document.querySelector(".route-key");
  key.className = `route-key route-day-${day}`;
  key.textContent = `01.${19+day} · 当前路线`;
  document.querySelectorAll("#map [data-index]").forEach(el => {
    el.setAttribute("aria-pressed",String(Number(el.dataset.index) === i && Number(el.dataset.day) === day));
  });
  const hotelNotes = {2:"到站后先放行李，晚上从北陵公园返回酒店。",3:"从酒店出发去老城，晚饭吃一顿烧烤（奉天街店），饭后返回酒店。",4:"从酒店出发去早市，参观博物馆后回酒店取行李，再去沈阳站。"};
  spot.innerHTML = `<a href="#day${day}">01.${19+day} · 查看当天行程 ↘</a><h3>${name}</h3><p>${i === hotel ? hotelNotes[day] : note}</p>`;
  const order = document.querySelector("#route-order");
  order.replaceChildren();
  for (const index of dayRoutes.find(route => route.day === day).order) {
    const item = document.createElement("li");
    item.append(placeButton(index, false, day));
    order.append(item);
  }
}
zoom.onclick = () => drawMap(!detailView);
for (const day of [2,3,4]) {
  const group = document.createElement("div");
  group.innerHTML = `<h4>01.${19+day}　${["初见盛京","老城漫游","转往大连"][day-2]}</h4>`;
  for (const i of new Set(dayRoutes.find(route => route.day === day).order)) group.append(placeButton(i,false,day));
  directory.append(group);
}
selectStop(0);

const returnChoice = document.querySelector("#return-choice");
const budgetKey = "winter-trip-2027:budget:v1";
const budgetInputs = [...document.querySelectorAll("[data-budget]")];
const redeemInputs = [...document.querySelectorAll("[data-redeem]")];
let budgetSaved = {};
try {
  const value = JSON.parse(localStorage.getItem(budgetKey) || "{}");
  if (value && typeof value === "object" && !Array.isArray(value)) budgetSaved = value;
} catch { /* Use defaults when storage is unavailable. */ }
const hotelRevision = "720+582+712/6:v1";
if (budgetSaved.hotelRevision !== hotelRevision) budgetSaved.hotel = "335.67";
if (["c1301", "k6067"].includes(budgetSaved.returnChoice)) returnChoice.value = budgetSaved.returnChoice;
for (const input of budgetInputs) {
  const saved = budgetSaved[input.dataset.budget];
  if (typeof saved === "string" && (saved === "" || (Number.isFinite(Number(saved)) && Number(saved) >= 0 && Number(saved) <= 1000000))) input.value = saved;
}
for (const input of redeemInputs) {
  const saved = budgetSaved[`redeem:${input.dataset.redeem}`];
  if (typeof saved === "boolean") input.checked = saved;
}
function updateBudget(save = false) {
  let cash = 0, redeemed = 0, pending = 0;
  const values = { returnChoice: returnChoice.value, hotelRevision };
  for (const input of redeemInputs) values[`redeem:${input.dataset.redeem}`] = input.checked;
  for (const input of budgetInputs) {
    values[input.dataset.budget] = input.value;
    const alternative = ["c1301", "k6067"].includes(input.dataset.budget);
    const excluded = alternative && input.dataset.budget !== returnChoice.value;
    input.disabled = excluded;
    const toggle = redeemInputs.find(item => item.dataset.redeem === input.dataset.budget);
    if (toggle) toggle.disabled = excluded;
    if (excluded) continue;
    if (input.value === "" || !input.validity.valid) { pending++; continue; }
    const cents = Math.round(Number(input.value) * 100);
    if (values[`redeem:${input.dataset.budget}`]) redeemed += cents;
    else cash += cents;
  }
  const money = cents => `¥${(cents / 100).toFixed(2)}`;
  document.querySelector("#budget-total").textContent = money(cash);
  document.querySelector("#budget-redeemed").textContent = money(redeemed);
  document.querySelector("#budget-pending").textContent = `${pending} 项`;
  document.querySelector("#budget-status").textContent = pending ? "未填写或金额无效的项目尚未计入，当前金额为部分预算。" : "全部项目已填写，以上为每人现金预算。";
  if (save) try { localStorage.setItem(budgetKey, JSON.stringify(values)); } catch { /* Edits still work in this page. */ }
}
for (const input of [...budgetInputs, ...redeemInputs]) input.addEventListener("input", () => updateBudget(true));
returnChoice.addEventListener("change", () => updateBudget(true));
updateBudget();
