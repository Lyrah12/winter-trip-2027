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
