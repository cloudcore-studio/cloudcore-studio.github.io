const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const layoutLog = [];
const source = fs.readFileSync('backups/team-v9.js', 'utf8');
function element() {
  const classes = new Set(), attrs = {}, listeners = {};
  return {
    style: new Proxy({}, {set(target, key, value) {layoutLog.push('write'); target[key] = value; return true;}}), attrs, listeners,
    classList: {add:x=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x),toggle:(x,v)=>v?classes.add(x):classes.delete(x)},
    setAttribute:(k,v)=>attrs[k]=v, hasAttribute:k=>k in attrs,
    addEventListener:(k,fn)=>listeners[k]=fn,
    getBoundingClientRect(){layoutLog.push('read'); return {left:0,top:10,bottom:360,width:400,height:350};},
    setPointerCapture(id){this.capture=id;}, hasPointerCapture(id){return this.capture===id;}, releasePointerCapture(){this.capture=null;}, focus(){},
    emit(type, props={}) {const e={pointerId:1,isPrimary:true,pointerType:'mouse',button:0,buttons:0,clientX:200,clientY:180,preventDefault(){this.prevented=true;},...props}; listeners[type]?.(e); return e;}
  };
}
const root=element(), scene=element(), button=element(), model=element(), head=element();
model.querySelector=()=>head;
const reduced={matches:false,addEventListener(){}}, fine={matches:true,addEventListener(){}};
const globalListeners = {}, documentListeners = {}, mutationCallbacks = [], intersectionCallbacks = [], resizeCallbacks = [];
const frames=new Map(); let serial=0, time=0;
const globals={root,scene,button,model,head,document:{documentElement:root,hidden:false,body:element(),addEventListener(type, callback){documentListeners[type]=callback;}},innerHeight:800,
  matchMedia:q=>q.includes('reduced')?reduced:fine,
  requestAnimationFrame:fn=>{frames.set(++serial,fn);return serial;},cancelAnimationFrame:id=>frames.delete(id),
  addEventListener(type, callback){globalListeners[type]=callback;},MutationObserver:class{constructor(fn){mutationCallbacks.push(fn);}observe(){}},IntersectionObserver:class{constructor(fn){intersectionCallbacks.push(fn);}observe(){}},ResizeObserver:class{constructor(fn){resizeCallbacks.push(fn);}observe(){}},console};
globals.window=globals;
vm.createContext(globals);
vm.runInContext(source.slice(source.indexOf('    const root ='),source.indexOf('    function loadTexture'))+'\nenableInteraction(scene,model,button,"Icelay"); globalThis.control=controllers.get(scene);',globals);
function settle(){for(let i=0;frames.size && i<150;i++){const batch=[...frames.values()];frames.clear();time+=17;batch.forEach(fn=>fn(time));}assert.equal(frames.size,0);}
const transform=()=>model.style.transform.replace(/\.000(?=deg)/g,'');
assert.equal(transform(),'rotateX(-7deg) rotateY(-27deg)');
scene.emit('pointerdown',{buttons:1});
scene.emit('pointermove',{clientX:440,buttons:1});
scene.emit('pointerup',{clientX:440}); settle();
assert.match(transform(),/rotateY\(141deg\)/); assert.equal(button.attrs['aria-pressed'],'true'); assert.equal(scene.capture,null);
button.emit('click');settle();assert.match(transform(),/rotateY\(-27deg\)/);
scene.emit('pointerdown',{pointerType:'touch'});
const vertical=scene.emit('pointermove',{pointerType:'touch',clientX:202,clientY:210});
assert.ok(!vertical.prevented);assert.ok(!scene.classList.contains('is-dragging'));assert.match(transform(),/rotateY\(-27deg\)/);
scene.emit('pointerdown',{pointerType:'touch'});
const horizontal=scene.emit('pointermove',{pointerType:'touch',clientX:230,clientY:182});
assert.ok(horizontal.prevented);assert.equal(scene.capture,1);
scene.emit('pointercancel',{pointerType:'touch'});settle();assert.equal(scene.capture,null);assert.ok(!scene.classList.contains('is-dragging'));
scene.emit('keydown',{key:'Home'});settle();
globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:390,clientY:70});settle();assert.ok(Math.abs(Number(head.style.transform.match(/rotateY\(([-\d.]+)/)[1]))>1);
root.classList.add('effects-paused');globals.control.rest(true);
const paused=transform();globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:0,clientY:0});assert.equal(transform(),paused);
scene.emit('keydown',{key:'ArrowRight'});assert.match(transform(),/rotateY\(3deg\)/);
scene.emit('keydown',{key:'Home'});assert.match(transform(),/rotateY\(-27deg\)/);
root.classList.remove('effects-paused');reduced.matches=true;globals.control.rest(true);
scene.emit('pointerdown',{buttons:1});scene.emit('pointermove',{buttons:1,clientX:300,clientY:-999});scene.emit('pointerup');
assert.match(transform(),/rotateX\(28deg\)/);assert.equal(frames.size,0);
reduced.matches=false;globals.control.setVisible(false);globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:390,clientY:10});assert.equal(frames.size,0);

// Geometry and texture setup must remain byte-for-byte equivalent.
const old = fs.readFileSync('backups/team-v7.js', 'utf8');
assert.equal(source.slice(0, source.indexOf('    const root =')), old.slice(0, old.indexOf('    const root =')));
assert.equal(source.slice(source.indexOf('    function loadTexture')), old.slice(old.indexOf('    function loadTexture')));
assert.ok(!scene.classList.contains('skin-in-view'));
intersectionCallbacks[0]([{target:scene,isIntersecting:true}]);
assert.ok(scene.classList.contains('skin-in-view'));

// Many raw drag samples perform no transform writes and share one queued frame.
scene.emit('keydown',{key:'Home'}); settle();
scene.emit('pointerdown',{buttons:1});
layoutLog.length=0;
for(let x=201;x<=500;x++) scene.emit('pointermove',{buttons:1,clientX:x});
assert.equal(layoutLog.length,0,'raw drag must not read layout or write transforms');
assert.equal(frames.size,1,'drag queues one frame');
scene.emit('pointerup',{clientX:500});
assert.match(transform(),/rotateY\(183deg\)/,'pointerup flushes the latest drag target');
assert.equal(frames.size,0,'settled drag releases its RAF');

// Two skins share a single RAF; cached bounds are read once after invalidation.
const scene2=element(), model2=element(), head2=element(), button2=element();
model2.querySelector=()=>head2;
Object.assign(globals,{scene2,model2,head2,button2});
vm.runInContext('enableInteraction(scene2,model2,button2,"Mqwtzz");',globals);
layoutLog.length=0;
globalListeners.resize();
for(let x=1;x<=300;x++) globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:x,clientY:70});
assert.equal(layoutLog.length,0,'raw mouse events must not touch layout or styles');
assert.equal(frames.size,1,'both skins share one RAF');
settle();
assert.equal(layoutLog.filter(x=>x==='read').length,2);
assert.deepEqual(layoutLog.slice(0,2),['read','read'],'all bounds read before any style write');
layoutLog.length=0;
globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:340,clientY:90});settle();
assert.equal(layoutLog.filter(x=>x==='read').length,0,'bounds remain cached between pointer bursts');
resizeCallbacks[0]([{target:globals.document.body}]);
layoutLog.length=0;
globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:350,clientY:90});settle();
assert.equal(layoutLog.filter(x=>x==='read').length,2,'layout changes above scenes invalidate bounds');

// Suspension/reduced motion/visibility stop decorative work, while explicit controls remain usable.
root.classList.add('effects-suspended'); mutationCallbacks[0]();
layoutLog.length=0;
globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:350,clientY:90});
assert.equal(frames.size,0);assert.equal(layoutLog.length,0);
button.emit('click');assert.equal(frames.size,0);
root.classList.remove('effects-suspended');
globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:350,clientY:90});
assert.equal(frames.size,1);
globals.document.hidden=true;documentListeners.visibilitychange();
assert.equal(frames.size,0);
globals.document.hidden=false;
intersectionCallbacks[0]([{target:scene,isIntersecting:false},{target:scene2,isIntersecting:false}]);
assert.ok(!scene.classList.contains('skin-in-view'));assert.ok(!scene2.classList.contains('skin-in-view'));
globalListeners.pointermove({pointerType:'mouse',buttons:0,clientX:350,clientY:90});
assert.equal(frames.size,0);
assert.equal(scene.attrs['aria-describedby'],'team-controls-hint');
console.log('PASS: geometry/UV preserved; drag/cape/keyboard/touch regression; shared bounded RAF; batched writes; bounds caching/invalidation; suspension; offscreen CSS state.');
