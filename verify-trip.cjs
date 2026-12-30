const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const script = fs.readFileSync('script.js', 'utf8');

function environment(saved = new Map()) {
  class Element {
    constructor() { this.children = []; this.dataset = {}; this.style = {}; this.attrs = {}; this.events = {}; this.value = ''; this.checked = false; this.hidden = false; this.classList = { add() {}, toggle() {} }; }
    append(...children) { this.children.push(...children); }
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
  get('#return-choice').value = 'c1301';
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
      createElement: () => new Element(), createElementNS: () => new Element(), head: get('head')
    },
    window: { matchMedia: () => ({ matches: false }) }, location: { hash: '' },
    localStorage: { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) }
  });
  vm.runInContext(script, context);
  vm.runInContext(fs.readFileSync('dalian.js', 'utf8'), context);
  return { context, get, inputs, redeems, saved, run: code => vm.runInContext(code, context) };
}

(async () => {
  const env = environment();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(env.get('#budget-total').textContent, '¥560.17');
  assert.equal(env.get('#budget-redeemed').textContent, '¥225.00');
  assert.equal(env.get('#budget-pending').textContent, '3 项');
  const hotel = env.inputs.find(input => input.dataset.budget === 'hotel');
  assert.equal(hotel.value, '335.67');
  hotel.value = '240.25'; hotel.events.input();
  assert.equal(env.get('#budget-total').textContent, '¥464.75');
  const train = env.redeems.find(input => input.dataset.redeem === 'v716');
  train.checked = false; train.events.input();
  assert.equal(env.get('#budget-total').textContent, '¥519.25');
  assert.equal(env.get('#budget-redeemed').textContent, '¥170.50');
  hotel.value = '-1'; hotel.events.input();
  assert.equal(env.get('#budget-total').textContent, '¥279.00');
  assert.equal(env.get('#budget-pending').textContent, '4 项');
  hotel.value = '240.25'; hotel.events.input();
  const reload = environment(env.saved);
  assert.equal(reload.get('#budget-total').textContent, '¥519.25');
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
  assert.equal((html.match(/class="exchange">兑/g) || []).length, 5);
  assert.ok(!html.includes('¥100.5'));
  assert.ok(!html.includes('仅显示当前选中地点'));
  assert.ok(!html.includes('点击编号或地点查看安排'));
  const noStorage = environment();
  noStorage.context.localStorage.setItem = () => { throw new Error('blocked'); };
  noStorage.inputs[0].value = '19'; noStorage.inputs[0].events.input();
  assert.equal(noStorage.get('#budget-redeemed').textContent, '¥226.00');
  const choice = environment();
  const c1301 = choice.inputs.find(input => input.dataset.budget === 'c1301');
  const k6067 = choice.inputs.find(input => input.dataset.budget === 'k6067');
  assert.equal(c1301.disabled, false);
  assert.equal(k6067.disabled, true);
  choice.get('#return-choice').value = 'k6067'; choice.get('#return-choice').events.change();
  assert.equal(choice.get('#budget-redeemed').textContent, '¥226.00');
  assert.equal(choice.get('#budget-total').textContent, '¥560.17');
  assert.equal(k6067.disabled, false);
  assert.equal(c1301.disabled, true);
  const kRedeem = choice.redeems.find(input => input.dataset.redeem === 'k6067');
  kRedeem.checked = false; kRedeem.events.input();
  assert.equal(choice.get('#budget-total').textContent, '¥578.17');
  assert.equal(choice.get('#budget-redeemed').textContent, '¥208.00');
  c1301.value = ''; c1301.events.input();
  assert.equal(choice.get('#budget-pending').textContent, '3 项');
  const choiceReload = environment(choice.saved);
  assert.equal(choiceReload.get('#return-choice').value, 'k6067');
  assert.equal(choiceReload.get('#budget-total').textContent, '¥578.17');
  choice.get('#return-choice').value = 'c1301'; choice.get('#return-choice').events.change();
  assert.equal(choice.get('#budget-pending').textContent, '4 项');
  const legacy = environment(new Map([['winter-trip-2027:budget:v1', JSON.stringify({hotel:'100',return:'300','redeem:v716':false})]]));
  assert.equal(legacy.get('#budget-total').textContent, '¥614.67');
  assert.equal(legacy.inputs.find(input=>input.dataset.budget==='hotel').value,'335.67');
  for (const day of [5,6,7,8]) {
    env.run(`selectDalianDay(${day})`);
    assert.equal(env.run('dalianDay'), day);
    assert.equal(env.get('#dalian-order').children.length, env.run('dalianDays.find(d=>d.day===dalianDay).stops.length'));
    const expectedPins=env.run('Object.values(dalianHotels).filter(h=>inDalianView(h.coordinate,dalianView)).length + dalianDays.find(d=>d.day===dalianDay).stops.filter(stop=>stop[2] && !Object.values(dalianHotels).some(h=>h.name===stop[0]) && inDalianView(stop[2],dalianView)).length');
    assert.equal(env.get('#dalian-pins').children.length,expectedPins);
    for(const pin of env.get('#dalian-pins').children) assert.match(pin.style.cssText,/--day-color:/);
    const points=env.run('dalianDays.find(d=>d.day===dalianDay).stops.filter(stop=>stop[2]).map(stop=>projectDalian(stop[2],"full"))');
    for(const [x,y] of points) assert.ok(x>0 && x<1800 && y>0 && y<1440);
  }
  env.run('selectDalianDay(7); selectDalianStop(4)');
  assert.equal(env.get('#dalian-spot').children[1].textContent, '跨海大桥观景点');
  assert.ok(env.get('#dalian-spot').children[3].href.startsWith('https://uri.amap.com/search?'));
  env.run('showTripCity("dalian")');
  assert.equal(env.get('#shenyang-atlas').hidden, true);
  assert.equal(env.get('#dalian-atlas').hidden, false);
  env.run('showTripCity("shenyang")');
  assert.equal(env.get('#shenyang-atlas').hidden, false);
  assert.equal(env.run('dalianDay'), 7);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(ids).size,ids.length);
  assert.match(html,/id="day9"/);
  assert.ok(!html.includes('待一起填满'));
  assert.match(html,/15 小时 24 分钟/);
  assert.match(html,/02:21<sup>\+1 天/);
  assert.ok(!html.includes('day-map-link'));
  assert.ok(!html.includes('两班均计划兑换'));
  assert.match(html,/class="return-budget-options"/);
  assert.match(html,/value="335.67"/);
  const dalianScript=fs.readFileSync('dalian.js','utf8');
  assert.ok(!/leaflet|tile\.openstreetmap|unpkg\.com|fetch\(/i.test(dalianScript));
  assert.match(html,/src="\.\/dalian.webp"/);
  assert.equal(fs.readFileSync('dalian.webp').toString('ascii',8,12),'WEBP');
  for(const view of ['east','center','coast']) {
    assert.equal(fs.readFileSync(`dalian-${view}.webp`).toString('ascii',8,12),'WEBP');
    assert.match(html,new RegExp(`id="dalian-image-${view}"`));
  }
  assert.equal(env.run('dalianDays[0].stops[0][0]'), '融创壹号院（ONE SINO PARK）');
  assert.equal(env.run('dalianDays[1].stops[8][0]'), 'the once · 那片海海景民宿');
  assert.equal(env.run('dalianDays[2].stops[0][0]'), 'the once · 那片海海景民宿');
  assert.equal(env.run('dalianDays[3].stops[0][0]'), 'the once · 那片海海景民宿');
  env.run('selectDalianDay(6);selectDalianStop(2);setDalianView("full");setDalianView("coast");setDalianView("center")');
  assert.equal(env.run('dalianDay'),6);
  assert.equal(env.run('dalianSelected'),2);
  assert.equal(env.get('#dalian-image-center').hidden,false);
  assert.equal(env.get('#dalian-image-coast').hidden,true);
  assert.equal(env.get('#dalian-image-full').hidden,true);
  env.run('selectDalianHotel("once")');
  assert.equal(env.get('#dalian-spot').children[1].textContent,'the once · 那片海海景民宿');
  assert.match(env.get('#dalian-spot').children[2].textContent,/后两晚/);
  env.run('selectDalianDay(5);setDalianView("full")');
  assert.equal(env.get('#dalian-pins').children.filter(pin=>pin.dataset.dalianHotel==='sino').length,1);
  assert.equal(env.get('#dalian-pins').children.filter(pin=>pin.dataset.dalianHotel==='once').length,1);
  env.run('const shortSegment=document.createElementNS("http://www.w3.org/2000/svg","g");appendRouteSegment(shortSegment,[100,100],[170,100]);');
  assert.equal(env.run('shortSegment.children.length'),1);
  env.run('const longSegment=document.createElementNS("http://www.w3.org/2000/svg","g");appendRouteSegment(longSegment,[100,100],[700,100]);');
  assert.equal(env.run('longSegment.children.filter(el=>el.attrs.class==="route-arrow").length'),1);
  assert.equal(env.run('longSegment.children.some(el=>el.textContent)'),false);
  assert.ok(!script.includes('＞＞＞'));
  assert.ok(!dalianScript.includes('＞＞＞'));
  for(const day of [2,3,4]) {
    env.run(`selectStop(hotel,${day})`);
    assert.match(env.get('#route-order').children[0].children[0].style.cssText,/--day-color:/);
  }
  console.log('PASS: three offline submaps, retained day/selection, named hotel routes and deduplicated markers, geometric arrows, map projection/colors, budget persistence and return choices.');
})().catch(error => { console.error(error); process.exitCode = 1; });
