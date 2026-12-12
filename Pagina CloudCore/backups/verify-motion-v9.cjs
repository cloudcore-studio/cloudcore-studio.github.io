'use strict';

// Deterministic DOM/canvas harness: no browser dependencies or network access.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, 'winter-motion-v9.js'), 'utf8');

function eventTarget() {
    const handlers = new Map();
    return {
        addEventListener(type, handler) {
            if (!handlers.has(type)) handlers.set(type, new Set());
            handlers.get(type).add(handler);
        },
        removeEventListener(type, handler) { handlers.get(type)?.delete(handler); },
        emit(type, event = {}) { for (const handler of handlers.get(type) || []) handler(event); },
        listenerCount(type) { return handlers.get(type)?.size || 0; }
    };
}

function element() {
    const classes = new Set();
    return Object.assign(eventTarget(), {
        attributes: {}, textContent: '', querySelector: () => null,
        matches: selector => selector.includes('.hero-art'),
        classList: {
            add: value => classes.add(value),
            contains: value => classes.has(value),
            toggle(value, state) { if (state) classes.add(value); else classes.delete(value); }
        },
        setAttribute(name, value) { this.attributes[name] = value; }
    });
}

function canvas() {
    const draws = [];
    const context = {
        draws, clears: 0, transforms: [],
        fillRect(...rect) { draws.push({rect, alpha: this.globalAlpha, color: this.fillStyle}); },
        clearRect() { this.clears++; },
        setTransform(...transform) { this.transforms.push(transform); }
    };
    let width = 300;
    let height = 150;
    const result = Object.assign(element(), {context, writes: 0, getContext: () => context});
    Object.defineProperties(result, {
        width: {get: () => width, set(value) { width = value; result.writes++; }},
        height: {get: () => height, set(value) { height = value; result.writes++; }}
    });
    return result;
}

function harness(options = {}) {
    let time = 0;
    let nextID = 1;
    const rafs = new Map();
    const timers = new Map();
    const root = element();
    const toggle = element();
    const reveal = element();
    const snow = options.snow === false ? null : canvas();
    const trail = options.trail === false ? null : canvas();
    const fine = Object.assign(eventTarget(), {matches: options.fine !== false});
    const reduced = Object.assign(eventTarget(), {matches: options.reduced || false});
    const document = Object.assign(eventTarget(), {
        documentElement: root, hidden: false, hasFocus: () => true,
        getElementById: id => ({'ambient-snow': snow, 'cursor-trail': trail, 'motion-toggle': toggle}[id]),
        querySelectorAll: () => [reveal]
    });
    const window = Object.assign(eventTarget(), {
        innerWidth: options.width || 1200, innerHeight: options.height || 800,
        devicePixelRatio: 3,
        matchMedia: query => query.includes('reduced-motion') ? reduced : fine,
        setTimeout(callback) { const id = nextID++; timers.set(id, callback); return id; },
        clearTimeout(id) { timers.delete(id); }
    });
    const observer = {observed: new Set(), unobserved: new Set(), callback: null};
    function IntersectionObserver(callback) {
        observer.callback = callback;
        this.observe = el => observer.observed.add(el);
        this.unobserve = el => observer.unobserved.add(el);
    }
    if (options.observer !== false) window.IntersectionObserver = IntersectionObserver;
    const sandbox = {
        document, window, IntersectionObserver,
        performance: {now: () => time},
        requestAnimationFrame(callback) { const id = nextID++; rafs.set(id, callback); return id; },
        cancelAnimationFrame(id) { rafs.delete(id); },
        Math: Object.create(Math)
    };
    sandbox.Math.random = () => 0.5;
    vm.runInNewContext(source, sandbox, {filename: 'winter-motion-v9.js'});
    return {
        root, toggle, snow, trail, document, window, fine, reduced, observer, reveal,
        get rafCount() { return rafs.size; }, get timerCount() { return timers.size; },
        tick(delta = 1000 / 60) {
            time += delta;
            const pending = [...rafs.values()]; rafs.clear();
            pending.forEach(callback => callback(time));
            assert.ok(rafs.size <= 1, 'At most one particle RAF may be scheduled');
        },
        flushTimers() { const pending = [...timers.values()]; timers.clear(); pending.forEach(callback => callback()); },
        move(x, y, extra = {}) {
            window.emit('pointermove', {pointerType: 'mouse', buttons: 0, clientX: x, clientY: y, ...extra});
        }
    };
}

const desktop = harness();
assert.equal(desktop.snow.width, 1200, 'Snow DPR is capped at one');
assert.equal(desktop.snow.height, 800);
assert.equal(desktop.trail.width, 1500, 'Cursor DPR is capped at 1.25');
assert.equal(desktop.rafCount, 1);
desktop.tick();
assert.equal(desktop.snow.context.draws.length, 84, '72 snowflakes include twelve pixel crosses');
desktop.move(10, 20);
desktop.move(200, 20);
desktop.tick();
assert.ok(desktop.trail.context.draws.length > 30, 'Cursor path is interpolated');
assert.equal(desktop.rafCount, 1, 'Snow and trail share one scheduler');
desktop.observer.callback([{target: desktop.reveal, isIntersecting: true}]);
assert.equal(desktop.reveal.classList.contains('reveal-done'), false);
desktop.reveal.emit('animationend', {target: desktop.reveal, animationName: 'content-arrive'});
assert.ok(desktop.reveal.classList.contains('reveal-done'), 'Completed reveals cannot replay after resume');

for (let frame = 0; frame < 60; frame++) {
    const before = desktop.trail.context.draws.length;
    for (let i = 0; i < 300; i++) desktop.move(10 + i % 200, 20 + frame);
    desktop.tick();
    assert.ok(desktop.trail.context.draws.length - before <= 144, 'Input bursts never exceed particle budget');
}
desktop.window.emit('scroll');
const clearsAfterScroll = desktop.trail.context.clears;
desktop.window.emit('scroll');
assert.equal(desktop.trail.context.clears, clearsAfterScroll, 'An empty trail is not cleared on every scroll');

desktop.window.emit('blur');
assert.equal(desktop.rafCount, 0, 'Blur cancels animation work');
const snowBeforePause = desktop.snow.context.draws.length;
desktop.tick(5000);
assert.equal(desktop.snow.context.draws.length, snowBeforePause);
desktop.window.emit('focus');
assert.equal(desktop.rafCount, 1);
desktop.tick();
desktop.document.hidden = true;
desktop.document.emit('visibilitychange');
assert.equal(desktop.rafCount, 0, 'Hidden documents do not animate');
desktop.document.hidden = false;
desktop.document.emit('visibilitychange');
desktop.toggle.emit('click');
assert.equal(desktop.rafCount, 0);
assert.equal(desktop.toggle.attributes['aria-pressed'], 'true');
desktop.window.emit('focus');
assert.equal(desktop.rafCount, 0, 'Focus does not override manual pause');
desktop.toggle.emit('click');
assert.equal(desktop.rafCount, 1);

const mobile = harness({fine: false, width: 390, height: 844});
assert.equal(mobile.trail.width, 1, 'Coarse devices do not allocate a full-screen cursor buffer');
assert.equal(mobile.trail.height, 1);
assert.equal(mobile.window.listenerCount('pointermove'), 0, 'Coarse devices have no cursor event processing');
mobile.tick();
assert.equal(mobile.snow.context.draws.length, 42, '36 mobile flakes include six pixel crosses');
const initialWrites = mobile.snow.writes;
for (let i = 0; i < 25; i++) {
    mobile.window.innerHeight = 700 + i;
    mobile.window.emit('resize');
}
assert.equal(mobile.timerCount, 1, 'Resize bursts are debounced');
assert.equal(mobile.snow.writes, initialWrites, 'No buffer reallocations during a resize burst');
mobile.flushTimers();
assert.equal(mobile.snow.height, 724);
assert.equal(mobile.snow.writes, initialWrites + 2);
mobile.window.emit('resize'); mobile.flushTimers();
assert.equal(mobile.snow.writes, initialWrites + 2, 'Identical dimensions do not reallocate');
mobile.fine.matches = true; mobile.fine.emit('change');
assert.equal(mobile.window.listenerCount('pointermove'), 1);
assert.equal(mobile.trail.width, Math.round(390 * 1.25));
mobile.fine.matches = false; mobile.fine.emit('change');
assert.equal(mobile.window.listenerCount('pointermove'), 0);
assert.equal(mobile.trail.width, 1);

const cursorOnly = harness({snow: false});
assert.equal(cursorOnly.rafCount, 0, 'Cursor-only mode is idle until movement');
cursorOnly.move(NaN, 4); cursorOnly.move(-1, 3); cursorOnly.move(3000, 4);
assert.equal(cursorOnly.rafCount, 0, 'Malformed and out-of-viewport input is ignored');
cursorOnly.move(30, 30); cursorOnly.tick();
for (let i = 0; i < 40; i++) cursorOnly.tick();
assert.equal(cursorOnly.rafCount, 0, 'The last trail particle lets the scheduler sleep');
cursorOnly.move(100, 100); cursorOnly.tick();
cursorOnly.window.emit('keydown', {key: 'Tab'}); cursorOnly.tick();
assert.equal(cursorOnly.rafCount, 0, 'Keyboard navigation clears the decorative trail');

const minimal = harness({snow: false, trail: false, observer: false});
assert.equal(minimal.rafCount, 0);
assert.ok(minimal.reveal.classList.contains('is-visible'), 'Content remains visible without IntersectionObserver');
minimal.toggle.emit('click');
assert.ok(minimal.root.classList.contains('effects-paused'), 'Controls still work without optional canvases');
const scrollbar = harness();
scrollbar.root.clientWidth = 1185;
scrollbar.window.emit('resize'); scrollbar.flushTimers();
assert.equal(scrollbar.snow.width, 1185, 'Particle coordinates exclude the scrollbar');
assert.equal(scrollbar.trail.width, Math.round(1185 * 1.25));
const reduced = harness({reduced: true});
assert.equal(reduced.rafCount, 0, 'Reduced motion starts with no animation work');
reduced.reduced.matches = false; reduced.reduced.emit('change', {matches: false});
assert.equal(reduced.rafCount, 1);
reduced.reduced.matches = true; reduced.reduced.emit('change', {matches: true});
assert.equal(reduced.rafCount, 0);
assert.ok(reduced.observer.observed.has(reduced.reveal));
reduced.observer.callback([{target: reduced.reveal, isIntersecting: true}]);
assert.ok(reduced.reveal.classList.contains('is-visible'));
assert.ok(reduced.observer.unobserved.has(reduced.reveal), 'Reveals run once and release their observation');
assert.ok(reduced.reveal.classList.contains('reveal-done'), 'Reduced-motion reveals are finished immediately');

const headingReveal = harness();
const heading = element();
headingReveal.reveal.querySelector = () => heading;
headingReveal.observer.callback([{target: headingReveal.reveal, isIntersecting: true}]);
headingReveal.reveal.emit('animationend', {target: headingReveal.reveal, animationName: 'content-arrive'});
assert.equal(headingReveal.reveal.classList.contains('reveal-done'), false, 'A longer heading animation is allowed to finish');
headingReveal.reveal.emit('animationend', {target: heading, animationName: 'heading-arrive'});
assert.ok(headingReveal.reveal.classList.contains('reveal-done'));

const plainReveal = harness();
plainReveal.reveal.matches = () => false;
plainReveal.observer.callback([{target: plainReveal.reveal, isIntersecting: true}]);
assert.ok(plainReveal.reveal.classList.contains('reveal-done'), 'Nonanimated panels finish immediately');

const pauseReveal = harness();
pauseReveal.observer.callback([{target: pauseReveal.reveal, isIntersecting: true}]);
pauseReveal.toggle.emit('click');
assert.ok(pauseReveal.reveal.classList.contains('reveal-done'), 'Pausing mid-reveal prevents its replay');

console.log('PASS: shared RAF, snow density, DPR, mobile listeners, bounded input, lifecycle, resize bursts, idle trail and accessible fallbacks.');
