const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('backups/team-details-v14.js', 'utf8');

function harness({reduced = false, supported = true, initiallyOpen = false, throws = false} = {}) {
  const observers = [], animations = [], frames = new Map();
  const globalEvents = {}, documentEvents = {}, mediaEvents = {};
  let serial = 0, height = 270, width = 280;
  function node() {
    const attrs = {}, classes = new Set(), events = {};
    return {
      attrs, events,
      classList: {add: x => classes.add(x), contains: x => classes.has(x), toggle: (x,v) => v ? classes.add(x) : classes.delete(x)},
      setAttribute: (k,v) => {attrs[k] = v;},
      addEventListener: (k,fn) => {(events[k] ||= []).push(fn);},
      emit(k, extra = {}) {const event = {button:0, defaultPrevented:false, preventDefault() {this.defaultPrevented=true;}, ...extra}; for (const fn of events[k] || []) fn(event); return event;}
    };
  }
  const details = node(), summary = node(), panel = node(), content = node();
  details.open = initiallyOpen;
  const style = {removeProperty(k) {delete this[k];}};
  panel.style = style;
  panel.inert = false;
  content.getBoundingClientRect = () => ({width, height: details.open ? height : 0});
  details.querySelector = selector => selector === 'summary' ? summary : panel;
  panel.querySelector = () => content;
  function active() {return animations.findLast(a => !a.cancelled);}
  panel.getBoundingClientRect = () => ({height: !details.open ? 0 : (active()?.height ?? (style.height === undefined ? height : parseFloat(style.height)))});
  if (supported) panel.animate = (keys, options) => {
    if (throws) throw new Error('Animation refused');
    const record = {
      keys, options, height: parseFloat(keys[0].height), opacity: Number(keys[0].opacity), cancelled:false, onfinish:null,
      cancel() {this.cancelled=true;},
      progress(value) {this.height=parseFloat(keys[0].height)+(parseFloat(keys[1].height)-parseFloat(keys[0].height))*value;this.opacity=Number(keys[0].opacity)+(Number(keys[1].opacity)-Number(keys[0].opacity))*value;},
      finish() {this.progress(1);this.onfinish?.();}
    };
    animations.push(record);return record;
  };
  const media = {matches:reduced, addEventListener:(type,fn)=>{(mediaEvents[type] ||= []).push(fn);}};
  const document = {hidden:false, querySelectorAll:()=>[details], addEventListener:(type,fn)=>{(documentEvents[type] ||= []).push(fn);}};
  const globals = {
    document, reducedMotion:media,
    getComputedStyle:() => ({opacity:String(active()?.opacity ?? style.opacity ?? 1)}),
    requestAnimationFrame:fn => {frames.set(++serial,fn);return serial;}, cancelAnimationFrame:id=>frames.delete(id),
    addEventListener:(type,fn)=>{(globalEvents[type] ||= []).push(fn);},
    ResizeObserver:class {constructor(fn){this.callback=fn;observers.push(this);}observe(target){this.target=target;}}
  };
  globals.window=globals;
  vm.runInNewContext(source+'\nsetupTeamDetails();', globals);
  return {details,summary,panel,content,animations,active,frames,observers,media,
    click:()=>summary.emit('click'),
    resize(h,w=width) {height=h;width=w;observers[0].callback([{contentRect:{height,width}}]);},
    flush() {const work=[...frames.values()];frames.clear();for(const fn of work)fn();},
    setReduced(value) {media.matches=value;for(const fn of mediaEvents.change || [])fn({matches:value});},
    hide() {document.hidden=true;for(const fn of documentEvents.visibilitychange || [])fn();}
  };
}

const normal = harness();
assert.ok(normal.details.classList.contains('details-ready'));
assert.equal(normal.summary.attrs['aria-expanded'],'false');
assert.equal(normal.panel.inert,true);
assert.ok(normal.click().defaultPrevented);
assert.equal(normal.details.open,true);
assert.equal(normal.summary.attrs['aria-expanded'],'true');
assert.equal(normal.panel.inert,false);
assert.deepEqual(Array.from(normal.active().keys, k=>k.height),['0px','270px']);
normal.active().finish();
assert.equal(normal.details.open,true);
assert.equal(normal.panel.style.height,undefined,'opening cleans up the fixed height');
assert.equal(normal.panel.style.opacity,undefined);
normal.click();
assert.equal(normal.details.open,true,'native content remains rendered during closing');
assert.equal(normal.panel.inert,true,'closing content immediately leaves the focus order');
assert.equal(normal.summary.attrs['aria-expanded'],'false');
normal.active().progress(.5);
assert.equal(normal.details.open,true);
normal.active().finish();
assert.equal(normal.details.open,false,'native close commits only at the zero-height endpoint');
assert.equal(normal.panel.style.height,undefined);

const rapid = harness();
rapid.click();
const opening=rapid.active(), staleFinish=opening.onfinish;
opening.progress(.4);
rapid.click();
const closing=rapid.active();
assert.equal(parseFloat(closing.keys[0].height),108,'reversal starts at the currently painted height');
assert.equal(closing.keys[0].opacity,.4);
assert.equal(opening.cancelled,true);
staleFinish();
assert.equal(closing.cancelled,false,'a stale completion cannot finish a newer transition');
closing.progress(.25);
rapid.click();
assert.equal(parseFloat(rapid.active().keys[0].height),81);
assert.equal(rapid.active().keys[1].height,'270px');
rapid.active().finish();
assert.equal(rapid.details.open,true);
assert.equal(rapid.panel.style.height,undefined);

const responsive = harness();
responsive.click(); responsive.active().progress(.5);
assert.equal(responsive.observers[0].target,responsive.content,'observe intrinsic content, not the animated panel');
responsive.resize(400,180);responsive.resize(430,170);
assert.equal(responsive.frames.size,1,'resize bursts share one retarget frame');
responsive.flush();
assert.equal(responsive.active().keys[0].height,'135px');
assert.equal(responsive.active().keys[1].height,'430px');
responsive.active().finish();
assert.equal(responsive.panel.getBoundingClientRect().height,430);
assert.equal(responsive.panel.style.height,undefined,'open content remains responsive after completion');
responsive.resize(500,160);
assert.equal(responsive.frames.size,0,'settled content needs no animation loop');

const reduced = harness({reduced:true});
reduced.click();assert.equal(reduced.details.open,true);assert.equal(reduced.animations.length,0);
reduced.click();assert.equal(reduced.details.open,false);
const changing = harness();changing.click();changing.active().progress(.3);changing.resize(400);
changing.setReduced(true);
assert.equal(changing.active(),undefined);
assert.equal(changing.frames.size,0);
assert.equal(changing.details.open,true);
assert.equal(changing.panel.style.height,undefined);
changing.click();assert.equal(changing.details.open,false);

const fallback = harness({supported:false});
assert.equal(fallback.details.classList.contains('details-ready'),false);
assert.equal(fallback.click().defaultPrevented,false,'unsupported browsers retain the native click');
const refused = harness({throws:true});refused.click();assert.equal(refused.details.open,true);refused.click();assert.equal(refused.details.open,false);
const hidden = harness();hidden.click();hidden.hide();assert.equal(hidden.active(),undefined);assert.equal(hidden.details.open,true);
const native = harness({initiallyOpen:true});native.details.open=false;native.details.emit('toggle');assert.equal(native.summary.attrs['aria-expanded'],'false');
console.log('PASS: smooth native disclosure lifecycle, reversal races, responsive retargeting, reduced motion, hidden tab, native fallback and inline-style cleanup.');
