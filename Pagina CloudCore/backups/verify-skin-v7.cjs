const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('backups/team-v7.js', 'utf8');
function element() {
  const classes = new Set(), attrs = {}, listeners = {};
  return {
    style: {}, attrs, listeners,
    classList: {add:x=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x),toggle:(x,v)=>v?classes.add(x):classes.delete(x)},
    setAttribute:(k,v)=>attrs[k]=v, hasAttribute:k=>k in attrs,
    addEventListener:(k,fn)=>listeners[k]=fn,
    getBoundingClientRect:()=>({left:0,top:10,bottom:360,width:400,height:350}),
    setPointerCapture(id){this.capture=id;}, hasPointerCapture(id){return this.capture===id;}, releasePointerCapture(){this.capture=null;}, focus(){},
    emit(type, props={}) {const e={pointerId:1,isPrimary:true,pointerType:'mouse',button:0,buttons:0,clientX:200,clientY:180,preventDefault(){this.prevented=true;},...props}; listeners[type]?.(e); return e;}
  };
}
const root=element(), scene=element(), button=element(), model=element(), head=element();
model.querySelector=()=>head;
const reduced={matches:false,addEventListener(){}}, fine={matches:true,addEventListener(){}};
const frames=new Map(); let serial=0, time=0;
const globals={root,scene,button,model,head,document:{documentElement:root,hidden:false,addEventListener(){}},innerHeight:800,
  matchMedia:q=>q.includes('reduced')?reduced:fine,
  requestAnimationFrame:fn=>{frames.set(++serial,fn);return serial;},cancelAnimationFrame:id=>frames.delete(id),
  addEventListener(){},MutationObserver:class{observe(){}},IntersectionObserver:class{observe(){}},console};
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
globals.control.look({pointerType:'mouse',buttons:0,clientX:390,clientY:70});settle();assert.ok(Math.abs(Number(head.style.transform.match(/rotateY\(([-\d.]+)/)[1]))>1);
root.classList.add('effects-paused');globals.control.rest(true);
const paused=transform();globals.control.look({pointerType:'mouse',buttons:0,clientX:0,clientY:0});assert.equal(transform(),paused);
scene.emit('keydown',{key:'ArrowRight'});assert.match(transform(),/rotateY\(3deg\)/);
scene.emit('keydown',{key:'Home'});assert.match(transform(),/rotateY\(-27deg\)/);
root.classList.remove('effects-paused');reduced.matches=true;globals.control.rest(true);
scene.emit('pointerdown',{buttons:1});scene.emit('pointermove',{buttons:1,clientX:300,clientY:-999});scene.emit('pointerup');
assert.match(transform(),/rotateX\(28deg\)/);assert.equal(frames.size,0);
reduced.matches=false;globals.control.setVisible(false);globals.control.look({pointerType:'mouse',buttons:0,clientX:390,clientY:10});assert.equal(frames.size,0);
console.log('PASS: giro, capa tras arrastre, gesto vertical nativo, gesto horizontal, cancelación, seguimiento, pausa, teclado, inclinación limitada, reducción de movimiento, RAF inactivo.');
