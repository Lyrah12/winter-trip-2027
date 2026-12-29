"use strict";

const storageKey = "winter-trip-2027:checklist:v1";
const checks = [...document.querySelectorAll("[data-task]")];
let saved = {};
try {
  const parsed = JSON.parse(localStorage.getItem(storageKey) || "{}");
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) saved = parsed;
} catch { /* The checklist still works when storage is unavailable. */ }

function updateProgress() {
  document.querySelector("#check-progress").textContent = `${checks.filter(input => input.checked).length} / ${checks.length} 已完成`;
}

for (const input of checks) {
  input.checked = saved[input.dataset.task] === true;
  input.addEventListener("change", () => {
    saved[input.dataset.task] = input.checked;
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* Private mode or storage restrictions. */ }
    updateProgress();
  });
}
updateProgress();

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

document.querySelector("#print-plan").addEventListener("click", () => window.print());

const summary = `北行手记｜沈阳 × 大连
2027.01.20—01.27

【购票与预约】
1/6 14:15 买 K8158；18:00 买 V1450
1/9 09:30 买 V716
1/15 检查张学良旧居是否可购票
1/17 检查沈阳故宫是否可购票

1/20 Day1｜章丘 → 济南 → 沈阳北
K8158 19:33—20:06，¥18
V1450 21:11—次日11:33，¥135.5

1/21 Day2｜沈阳
中午壹号公馆放行李，西塔吃烤肉；下午北陵公园滑冰（门票¥5，单人车¥20/人，无需预约）。

1/22 Day3｜沈阳
中午韩餐 / 中街逛吃；下午沈阳故宫（¥25/位，提前5天预约，2.5—3h）、张学良旧居（¥18/位，提前7天预约，1h）、小南天主教堂（无需预约）；晚上烧烤。下午入场时间及顺序待确认。

1/23 Day4｜沈阳 → 大连
09:00 小河沿早市约1h；上午辽宁省博物馆约3h（无需预约），注意预留转场与进站时间。
V716（兑）15:37沈阳—20:58大连，¥100.5。
晚上酒店整顿；首选中山广场 / 星海广场附近，酒店待定。

1/24—1/27 Day5—8｜大连四天待定，返程待补充。

车次、票价与预约规则按计划记录，以官方实际信息为准。`;

document.querySelector("#copy-plan").addEventListener("click", async () => {
  const status = document.querySelector("#action-status");
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(summary);
    status.textContent = "已复制，可以粘贴到微信群。";
  } catch {
    const box = document.createElement("textarea");
    box.value = summary;
    box.setAttribute("aria-label", "行程摘要");
    box.style.cssText = "width:100%;height:260px;margin-top:15px;padding:12px;font-size:14px;background:#fcfaf5;color:#293e35;border:1px solid #a8b3a0;border-radius:3px";
    const old = document.querySelector("#summary-fallback");
    if (old) old.remove();
    box.id = "summary-fallback";
    status.after(box);
    box.focus();
    box.select();
    status.textContent = "浏览器未允许自动复制，请长按下方文字复制。";
  }
});
