const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const script = fs.readFileSync('script.js', 'utf8');

function environment(saved = new Map()) {
  class Element {
    constructor() { this.children = []; this.dataset = {}; this.style = {}; this.attrs = {}; this.events = {}; this.value = ''; this.checked = false; this.hidden = false; this.classList = { add() {}, toggle() {} }; }
    append(child) { this.children.push(child); }
    replaceChildren() { this.children = []; }
    setAttribute(key, value) { this.attrs[key] = String(value); }
    removeAttribute(key) { delete this.attrs[key]; }
    addEventListener(key, callback) { this.events[key] = callback; }
    decode() { return Promise.resolve(); }
    get childElementCount() { return this.children.length; }
    get validity() { return { valid: this.value === '' || (Number.isFinite(Number(this.value)) && Number(this.value) >= 0 && Number(this.value) <= 1000000) }; }
  }
  const elements = new Map();
  const get = selector => { if (!elements.has(selector)) elements.set(selector, new Element()); return elements.get(selector); };
  const inputs = [], redeems = [];
  for (const tag of html.matchAll(/<input\b[^>]*>/g)) {
    const budget = tag[0].match(/data-budget="([^"]+)"/);
    const redeem = tag[0].match(/data-redeem="([^"]+)"/);
    if (!budget && !redeem) continue;
    const input = new Element();
    if (budget) { input.dataset.budget = budget[1]; input.value = tag[0].match(/value="([^"]*)"/)?.[1] || ''; inputs.push(input); }
    if (redeem) { input.dataset.redeem = redeem[1]; input.checked = /\bchecked\b/.test(tag[0]); redeems.push(input); }
  }
  const walk = el => [el, ...el.children.flatMap(walk)];
  const context = vm.createContext({
    document: {
      querySelector: get,
      querySelectorAll(selector) {
        if (selector === '[data-budget]') return inputs;
        if (selector === '[data-redeem]') return redeems;
        if (selector === '#map [data-index]') return [...elements.values()].flatMap(walk).filter(el => 'index' in el.dataset);
        return [];
      },
      createElement: () => new Element(), createElementNS: () => new Element()
    },
    window: { matchMedia: () => ({ matches: false }) }, location: { hash: '' },
    localStorage: { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) }
  });
  vm.runInContext(script, context);
  return { context, get, inputs, redeems, saved, run: code => vm.runInContext(code, context) };
}

(async () => {
  const env = environment();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(env.get('#budget-total').textContent, '¥68.00');
  assert.equal(env.get('#budget-redeemed').textContent, '¥208.00');
  assert.equal(env.get('#budget-pending').textContent, '5 项');
  const hotel = env.inputs.find(input => input.dataset.budget === 'hotel');
  hotel.value = '240.25'; hotel.events.input();
  assert.equal(env.get('#budget-total').textContent, '¥308.25');
  const train = env.redeems.find(input => input.dataset.redeem === 'v716');
  train.checked = false; train.events.input();
  assert.equal(env.get('#budget-total').textContent, '¥362.75');
  assert.equal(env.get('#budget-redeemed').textContent, '¥153.50');
  hotel.value = '-1'; hotel.events.input();
  assert.equal(env.get('#budget-total').textContent, '¥122.50');
  assert.equal(env.get('#budget-pending').textContent, '5 项');
  hotel.value = '240.25'; hotel.events.input();
  const reload = environment(env.saved);
  assert.equal(reload.get('#budget-total').textContent, '¥362.75');
  assert.equal(reload.redeems.find(input => input.dataset.redeem === 'v716').checked, false);
  for (const input of reload.inputs.filter(input => input.value === '')) { input.value = '0'; input.events.input(); }
  assert.equal(reload.get('#budget-pending').textContent, '0 项');
  assert.match(reload.get('#budget-status').textContent, /全部项目/);
  env.run('selectStop(hotel, 3)');
  assert.equal(env.run('selectedDay'), 3);
  assert.deepEqual(Array.from(env.run('dayRoutes[1].order')), [10, 3, 4, 5, 6, 11, 10]);
  env.get('#zoom').onclick();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(env.run('selectedDay'), 3);
  assert.equal(env.get('#map-city').hidden, true);
  assert.equal(env.get('#map-detail').hidden, false);
  // Rapid view/day switches must render only the final request.
  env.run('selectStop(3, 3); selectStop(7, 4); selectStop(hotel, 4)');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(env.get('#map-city').hidden, false);
  assert.equal(env.get('#routes').children[0].attrs.class, 'route-day-4');
  assert.equal(env.get('#routes').children[0].children.filter(el => el.attrs.points).length, 4);
  assert.match(env.get('#spot').innerHTML, /day4/);
  assert.deepEqual(Array.from(env.run('dayRoutes[0].order')), [0, 10, 1, 2, 10]);
  assert.deepEqual(Array.from(env.run('dayRoutes[2].order')), [10, 7, 8, 10, 9]);
  assert.equal(env.get('#route-order').children.length, 5);
  assert.equal((html.match(/class="exchange">兑/g) || []).length, 3);
  assert.ok(!html.includes('¥100.5'));
  assert.ok(!html.includes('仅显示当前选中地点'));
  assert.ok(!html.includes('点击编号或地点查看安排'));
  const noStorage = environment();
  noStorage.context.localStorage.setItem = () => { throw new Error('blocked'); };
  noStorage.inputs[0].value = '19'; noStorage.inputs[0].events.input();
  assert.equal(noStorage.get('#budget-redeemed').textContent, '¥209.00');
  console.log('PASS: budget totals, redemption, invalid/blank amounts, persistence, unavailable storage, hotel routes, retained day, rapid map switching, updated content.');
})().catch(error => { console.error(error); process.exitCode = 1; });
