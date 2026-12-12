// Regression checks execute the disclosure code from the current page, not a copied implementation.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('templates/index.html', 'utf8');
const start = html.indexOf('    function createDisclosure(');
const end = html.indexOf('    function setupGallery()', start);
assert.ok(start >= 0 && end > start, 'shared disclosure functions exist in the current page');
const source = html.slice(start, end);
assert.equal((html.match(/class="faq-panel"/g) || []).length, 6, 'every FAQ has an unpadded animation wrapper');
assert.match(html, /\.faq-answer\s*\{[^}]*padding-bottom:24px/);

function harness({supported = true, reduced = false, throws = false, initialServices = [true, false, false]} = {}) {
  const animations = [], observers = [], frames = new Map(), globalsEvents = {}, documentEvents = {}, mediaEvents = {};
  let serial = 0;
  const node = () => {
    const classes = new Set(), attrs = {}, events = {};
    return {attrs, events,
      classList: {add: x => classes.add(x), contains: x => classes.has(x), toggle: (x, value) => value ? classes.add(x) : classes.delete(x)},
      setAttribute(k, v) {attrs[k] = String(v);}, getAttribute: k => attrs[k] ?? null,
      addEventListener(type, fn) {(events[type] ||= []).push(fn);},
      emit(type, extra = {}) {const event = {button: 0, defaultPrevented: false, preventDefault() {this.defaultPrevented = true;}, ...extra}; for (const fn of events[type] || []) fn(event); return event;}
    };
  };
  const media = {matches: reduced, addEventListener(type, fn) {(mediaEvents[type] ||= []).push(fn);}};
  const document = {hidden: false, activeElement: null, documentElement: node(), addEventListener(type, fn) {(documentEvents[type] ||= []).push(fn);}};
  function unit(kind, index, contentHeight, padding = 0) {
    const root = node(), control = node(), panel = node(), content = node(), indicator = node();
    root.open = false;
    panel.hidden = false;
    panel.inert = false;
    panel.style = {removeProperty(k) {delete this[k];}};
    let height = contentHeight, width = 280;
    const rendered = () => kind === 'service' ? !panel.hidden : root.open;
    const active = () => animations.findLast(a => a.panel === panel && !a.cancelled);
    const bounds = () => ({width, height: rendered() ? height + padding : 0});
    content.getBoundingClientRect = bounds;
    panel.getBoundingClientRect = () => ({width, height: !rendered() ? 0 : active()?.height ?? (panel.style.height === undefined ? height + padding : parseFloat(panel.style.height))});
    panel.firstElementChild = content;
    panel.querySelector = () => content;
    root.querySelector = selector => selector === 'summary' ? control : panel;
    control.closest = () => root;
    control.querySelector = () => indicator;
    control.bounds = {top: 100, bottom: 180};
    control.getBoundingClientRect = () => control.bounds;
    control.scrolls = [];
    control.scrollIntoView = options => control.scrolls.push(options);
    control.setAttribute('aria-controls', `service-${index}`);
    control.setAttribute('aria-expanded', kind === 'service' && initialServices[index] ? 'true' : 'false');
    panel.computedOpacity = () => String(active()?.opacity ?? panel.style.opacity ?? 1);
    if (supported) panel.animate = (keys, options) => {
      if (throws) throw new Error('Animation unavailable');
      const animation = {keys, options, panel, height: parseFloat(keys[0].height), opacity: Number(keys[0].opacity), cancelled: false, onfinish: null,
        cancel() {this.cancelled = true;},
        progress(fraction) {this.height = parseFloat(keys[0].height) + (parseFloat(keys[1].height) - parseFloat(keys[0].height)) * fraction; this.opacity = Number(keys[0].opacity) + (Number(keys[1].opacity) - Number(keys[0].opacity)) * fraction;},
        finish() {this.progress(1); this.onfinish?.();}
      };
      animations.push(animation);
      return animation;
    };
    return {kind, root, control, panel, content, indicator, active,
      click() {document.activeElement = control; return control.emit('click');},
      resize(nextHeight, nextWidth = width) {height = nextHeight; width = nextWidth; const observer = observers.find(o => o.target === content); observer?.callback([{contentRect: {height, width}}]);}
    };
  }
  const services = [unit('service', 0, 620), unit('service', 1, 420), unit('service', 2, 300)];
  const team = unit('team', 0, 270), faq = unit('faq', 0, 120, 24), faq2 = unit('faq', 1, 90, 24);
  const natives = [team, faq, faq2], all = [...services, ...natives];
  document.querySelectorAll = selector => selector === '.service-toggle' ? services.map(x => x.control) : natives.map(x => x.root);
  const globals = {document, reducedMotion: media, innerHeight: 800,
    byId: id => services.find(x => x.control.getAttribute('aria-controls') === id)?.panel,
    getComputedStyle: panel => ({opacity: panel.computedOpacity()}),
    requestAnimationFrame: fn => {frames.set(++serial, fn); return serial;}, cancelAnimationFrame: id => frames.delete(id),
    addEventListener(type, fn) {(globalsEvents[type] ||= []).push(fn);},
    ResizeObserver: class {constructor(callback) {this.callback = callback; observers.push(this);} observe(target) {this.target = target;}}
  };
  globals.window = globals;
  vm.runInNewContext(source + '\nsetupServices(); setupNativeDetails();', globals);
  return {services, team, faq, faq2, all, frames, animations, observers, document, media,
    finishAll() {for (const animation of [...animations]) if (!animation.cancelled) animation.finish();},
    flush() {const work = [...frames.values()]; frames.clear(); for (const fn of work) fn();},
    event(type) {for (const fn of globalsEvents[type] || []) fn();},
    setReduced(value) {media.matches = value; for (const fn of mediaEvents.change || []) fn({matches:value});},
    hide() {document.hidden = true; for (const fn of documentEvents.visibilitychange || []) fn();}
  };
}

const normal = harness();
assert.equal(normal.services.filter(x => !x.panel.hidden).length, 1);
for (const item of [normal.team, normal.faq]) {
  assert.ok(item.root.classList.contains('details-ready'));
  assert.equal(item.panel.inert, true);
  assert.ok(item.click().defaultPrevented);
  assert.equal(item.root.open, true);
  assert.equal(item.control.attrs['aria-expanded'], 'true');
  item.active().finish();
  assert.equal(item.panel.style.height, undefined);
  item.click();
  assert.equal(item.root.open, true, 'native open remains set during animated closing');
  assert.equal(item.control.attrs['aria-expanded'], 'false');
  assert.equal(item.panel.inert, true);
  item.active().progress(.5);
  assert.ok(item.panel.getBoundingClientRect().height > 0);
  item.active().finish();
  assert.equal(item.root.open, false);
  assert.equal(item.panel.style.height, undefined);
  assert.equal(item.panel.style.opacity, undefined);
}
normal.faq.click();
assert.equal(normal.faq.active().keys[1].height, '144px', 'FAQ animation includes the inner 24px padding');
normal.faq2.click();
assert.equal(normal.faq.control.attrs['aria-expanded'], 'true', 'FAQs remain independent');
assert.equal(normal.faq2.control.attrs['aria-expanded'], 'true');
normal.finishAll();

const rapid = harness();
rapid.faq.click();
const opening = rapid.faq.active(), staleFinish = opening.onfinish;
opening.progress(.5);
rapid.faq.click();
const closing = rapid.faq.active();
assert.equal(closing.keys[0].height, '72px', 'reverse from the current painted height');
assert.equal(closing.keys[0].opacity, .5);
staleFinish();
assert.equal(closing.cancelled, false, 'stale completion cannot finish the newer animation');
closing.progress(.5);
rapid.faq.click();
assert.equal(rapid.faq.active().keys[0].height, '36px');
assert.equal(rapid.faq.active().keys[1].height, '144px');
rapid.finishAll();
assert.equal(rapid.faq.root.open, true);

const switching = harness();
switching.services[1].click();
assert.deepEqual(switching.services.map(x => x.control.attrs['aria-expanded']), ['false', 'true', 'false']);
assert.equal(switching.services[0].panel.hidden, false, 'old service stays painted until its close animation finishes');
assert.equal(switching.services[0].panel.inert, true);
switching.services[0].active().progress(.4);
switching.services[1].active().progress(.5);
switching.services[2].click();
assert.deepEqual(switching.services.map(x => x.control.attrs['aria-expanded']), ['false', 'false', 'true']);
assert.equal(switching.services[1].active().keys[0].height, '210px');
switching.finishAll();
assert.deepEqual(switching.services.map(x => x.panel.hidden), [true, true, false]);
assert.deepEqual(switching.services.map(x => x.indicator.textContent), ['+', '+', '^']);
switching.services[2].click(); switching.finishAll();
assert.ok(switching.services.every(x => x.panel.hidden), 'the active service can also be closed');
assert.ok(switching.services.every(x => x.panel.style.height === undefined));

const resize = harness();
resize.faq.click(); resize.faq.active().progress(.5);
assert.equal(resize.observers.find(o => o.target === resize.faq.content)?.target, resize.faq.content);
resize.faq.resize(220, 180); resize.faq.resize(250, 170);
assert.equal(resize.frames.size, 1, 'resize bursts share one pending frame');
resize.flush();
assert.equal(resize.faq.active().keys[0].height, '72px');
assert.equal(resize.faq.active().keys[1].height, '274px', 'retarget preserves padding at narrow widths');
resize.finishAll();
assert.equal(resize.faq.panel.getBoundingClientRect().height, 274);
resize.faq.resize(300, 160);
assert.equal(resize.frames.size, 0, 'settled open panels stay intrinsic without a loop');
assert.equal(resize.faq.panel.getBoundingClientRect().height, 324);

const scroll = harness();
scroll.services[1].control.bounds = {top: -150, bottom: -70};
scroll.services[1].click();
scroll.services[1].active().finish();
assert.equal(scroll.services[1].control.scrolls.length, 0, 'do not scroll while another service is still closing');
scroll.services[0].active().finish();
assert.equal(scroll.services[1].control.scrolls.length, 1);
assert.equal(scroll.services[1].control.scrolls[0].block, 'nearest');
scroll.services[2].control.bounds = {top: -100, bottom: -20};
scroll.services[2].click(); scroll.event('touchstart'); scroll.finishAll();
assert.equal(scroll.services[2].control.scrolls.length, 0, 'manual touch cancels deferred viewport correction');
scroll.services[1].click(); scroll.event('wheel'); scroll.finishAll();
assert.equal(scroll.services[1].control.scrolls.length, 1, 'manual wheel cancels deferred viewport correction');

const reduced = harness({reduced:true});
reduced.faq.click(); assert.equal(reduced.faq.root.open, true);
reduced.faq.click(); assert.equal(reduced.faq.root.open, false);
reduced.services[2].click(); assert.deepEqual(reduced.services.map(x => x.panel.hidden), [true, true, false]);
assert.equal(reduced.animations.length, 0);
const change = harness(); change.faq.click(); change.faq.resize(200); change.setReduced(true);
assert.equal(change.faq.active(), undefined); assert.equal(change.frames.size, 0);
assert.equal(change.faq.root.open, true); assert.equal(change.faq.panel.style.height, undefined);
const hidden = harness(); hidden.services[1].click(); hidden.faq.click(); hidden.hide();
assert.ok(hidden.animations.every(x => x.cancelled));
assert.equal(hidden.faq.root.open, true);
assert.deepEqual(hidden.services.map(x => x.panel.hidden), [true, false, true]);

const fallback = harness({supported:false});
assert.equal(fallback.faq.root.classList.contains('details-ready'), false);
assert.equal(fallback.faq.click().defaultPrevented, false, 'native interaction survives without WAAPI');
fallback.services[1].click(); assert.deepEqual(fallback.services.map(x => x.panel.hidden), [true, false, true]);
const refused = harness({throws:true}); refused.faq.click(); assert.equal(refused.faq.root.open, true); refused.faq.click(); assert.equal(refused.faq.root.open, false);
const native = harness(); native.faq.root.open = true; native.faq.root.emit('toggle');
assert.equal(native.faq.control.attrs['aria-expanded'], 'true'); assert.equal(native.faq.panel.inert, false);
native.faq.root.open = false; native.faq.root.emit('toggle'); assert.equal(native.faq.panel.inert, true);
const duplicate = harness({initialServices:[true,true,true]});
assert.deepEqual(duplicate.services.map(x => x.panel.hidden), [false,true,true], 'service initialization normalizes duplicate expanded states');
console.log('PASS: current inline disclosures — padded FAQ sizing, team lifecycle, reversal races, service exclusivity, resize, scroll cancellation, reduced motion, hidden tab, native/WAAPI fallbacks and style cleanup.');
