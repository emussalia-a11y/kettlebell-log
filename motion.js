'use strict';
// Motion and gestures. While a finger is down things follow it exactly; when it lifts, a spring takes over at the finger's speed.
const EASE_SHEET='cubic-bezier(.32,.72,0,1)',EASE_OUT='cubic-bezier(.23,1,.32,1)';
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
// Where a flick would come to rest, and how much an edge gives when pulled past its limit.
const glide=(v,rate=.998)=>v/1000*rate/(1-rate);
const rubber=(x,size)=>x*size*.55/(size+.55*Math.abs(x));

function spring({from,to,v=0,damping=1,response=.35,step,done}){
  const w=2*Math.PI/response,a=from-to,wd=w*Math.sqrt(Math.max(0,1-damping*damping));let t0=0,id=0,x=from,s=v;
  const at=t=>{const e=Math.exp(-damping*w*t);if(!wd)return(a+(v+w*a)*t)*e;return e*(a*Math.cos(wd*t)+(v+damping*w*a)/wd*Math.sin(wd*t))};
  const frame=now=>{
    t0||=now-8;const t=(now-t0)/1000,p=at(t);s=(p-at(t-.004))/.004;x=to+p;
    if(Math.abs(p)<.5&&Math.abs(s)<20){x=to;step(to);done?.();return}
    step(x);id=requestAnimationFrame(frame);
  };
  id=requestAnimationFrame(frame);
  return{stop(){cancelAnimationFrame(id)}};
}
// Speed over the last tenth of a second, in pixels per second.
function speedometer(){
  let L=[];
  return{add(p){const t=performance.now();L.push([t,p]);L=L.filter(x=>t-x[0]<100)},get(){const t=performance.now();L=L.filter(x=>t-x[0]<100);if(L.length<2)return 0;const[a,b]=[L[0],L.at(-1)];return b[0]-a[0]<8?0:(b[1]-a[1])/(b[0]-a[0])*1000}};
}

/* ---------- Drawing ---------- */
// Updates what changed and keeps the rest, so state changes can animate and the keyboard stays open.
function morph(el,html){const t=document.createElement('template');t.innerHTML=html;morphKids(el,t.content)}
function morphKids(a,b){
  const X=[...a.childNodes],Y=[...b.childNodes];
  Y.forEach((y,i)=>{const x=X[i];if(!x)a.append(y);else if(x.nodeType===y.nodeType&&x.nodeName===y.nodeName&&(x.id||'')===(y.id||'')&&x.dataset?.a===y.dataset?.a)morphNode(x,y);else x.replaceWith(y)});
  X.slice(Y.length).forEach(x=>x.remove());
}
function morphNode(x,y){
  if(x.nodeType!==1){if(x.data!==y.data)x.data=y.data;return}
  for(const n of x.getAttributeNames())if(!y.hasAttribute(n))x.removeAttribute(n);
  for(const n of y.getAttributeNames())if(x.getAttribute(n)!==y.getAttribute(n))x.setAttribute(n,y.getAttribute(n));
  if(/^(INPUT|TEXTAREA)$/.test(x.nodeName)){if(x!==document.activeElement&&x.value!==y.value)x.value=y.value;return}
  morphKids(x,y);
}

/* ---------- Pages ---------- */
// Leaves a picture of the old screen behind, draws the new one, and moves both along the same path in and out.
let endPage=null;
function still(page,y){ // A copy of a screen that takes no touches and answers to no id.
  const g=document.createElement('div'),c=page.cloneNode(true);g.className='ghost';g.inert=true;
  c.removeAttribute('id');c.removeAttribute('style');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
  g.append(c);page.after(g);g.scrollTop=y;
  const S=page.querySelectorAll('.scrollx');c.querySelectorAll('.scrollx').forEach((e,i)=>e.scrollLeft=S[i].scrollLeft);
  return g;
}
function turn(kind,draw){
  const page=document.querySelector('#app');endPage?.();
  if(!kind)return draw();
  if(calm()){draw();page.animate([{opacity:0},{opacity:1}],{duration:160,easing:'ease'});return}
  const y0=page.getBoundingClientRect().top,g=still(page,Math.max(0,-y0));if(y0>0)g.firstChild.style.marginTop=y0+'px';
  draw();
  const H=innerHeight,W=innerWidth,mid=`50% ${H/2-page.getBoundingClientRect().top}px`,run=(el,a,b,ms)=>el.animate([a,b],{duration:ms,easing:EASE_SHEET,fill:'both'});
  const over=kind==='push'||kind==='up',ms={push:380,pop:320,up:440,down:340}[kind];
  page.style.zIndex=over?2:1;g.style.zIndex=over?1:2;page.style.transformOrigin=mid;
  const rest={transform:'none',opacity:1},P={
    push:[[page,{transform:`translateX(${W}px)`},{transform:'none'}],[g,rest,{transform:`translateX(${-W*.28}px)`,opacity:.45}]],
    pop:[[page,{transform:`translateX(${-W*.28}px)`,opacity:.45},rest],[g,{transform:'none'},{transform:`translateX(${W}px)`}]],
    up:[[page,{transform:`translateY(${H}px)`},{transform:'none'}],[g,rest,{transform:'scale(.93)',opacity:.4}]],
    down:[[page,{transform:'scale(.93)',opacity:.4},rest],[g,{transform:'none'},{transform:`translateY(${H}px)`}]]}[kind];
  const R=P.map(([el,a,b])=>run(el,a,b,ms));
  endPage=()=>{endPage=null;R.forEach(r=>r.cancel());g.remove();page.style.zIndex=page.style.transformOrigin=''};
  const mine=endPage;R[0].onfinish=()=>{if(endPage===mine)mine()};
}

/* ---------- Bottom sheet ---------- */
function sheetMotion(root,onClose){
  const p=root.querySelector('.panel'),dim=root.querySelector('.dim'),body=root.querySelector('.body');let y=0,S=null,gone=false;
  const H=()=>p.offsetHeight||1,set=v=>{y=v;p.style.transform=v?`translate3d(0,${v}px,0)`:'';dim.style.opacity=clamp(1-v/H(),0,1)};
  const to=(t,o,done)=>{S?.stop();S=spring({from:y,to:t,step:set,done:()=>{S=null;done?.()},...o})};
  const M={
    enter(){if(calm()){root.animate([{opacity:0},{opacity:1}],{duration:160});return}set(H());to(0,{response:.36})},
    exit(v,done){gone=true;if(calm()){root.animate([{opacity:1},{opacity:0}],{duration:140,fill:'forwards'}).onfinish=done;return}to(H()+40,{v:Math.max(0,v||0),response:.3},done)}};
  let mode='',x0=0,y0=0,base=0,sp=null;
  const begin=(x,yy)=>{if(gone)return;x0=x;y0=yy;base=y;sp=speedometer();mode=S?'drag':'wait';if(S){S.stop();S=null}};
  const move=(x,yy,grip)=>{
    if(!mode||mode==='no'||gone)return false;
    if(mode==='wait'){const dx=x-x0,dy=yy-y0;if(Math.hypot(dx,dy)<6)return false;if(Math.abs(dx)>Math.abs(dy)||!(grip||dy>0&&body.scrollTop<=0)){mode='no';return false}mode='drag';y0=yy}
    const v=base+yy-y0;sp.add(yy);set(v<0?rubber(v,H()):v);return true;
  };
  const end=()=>{if(mode==='drag'&&!gone){const v=sp.get();if(y+glide(v)>Math.min(H()*.5,240)&&v>-50)onClose(v);else to(0,{v,damping:Math.abs(v)>200?.82:1,response:.32})}mode=''};
  p.addEventListener('touchstart',e=>{if(e.touches.length===1)begin(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
  p.addEventListener('touchmove',e=>{if(e.touches.length===1&&move(e.touches[0].clientX,e.touches[0].clientY,e.target.closest('.grip'))&&e.cancelable)e.preventDefault()},{passive:false});
  p.addEventListener('touchend',end);p.addEventListener('touchcancel',end);
  const grip=p.querySelector('.grip');
  grip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;grip.setPointerCapture(e.pointerId);begin(e.clientX,e.clientY)});
  grip.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')move(e.clientX,e.clientY,true)});
  grip.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')end()});
  return M;
}

/* ---------- Touch helpers ---------- */
// A click that follows a drag is not a tap.
let mute=false;
document.addEventListener('click',e=>{if(mute){mute=false;e.stopPropagation();e.preventDefault()}},true);
const muteClick=()=>{mute=true;setTimeout(()=>mute=false,60)};
document.addEventListener('touchstart',()=>{},{passive:true}); // Lets iPhone show pressed states.
// Follows one finger along one axis once the direction is clear. The CSS touch-action leaves the other axis to the browser.
function follow(e,el,{axis,start,move,end}){
  const get=ev=>axis==='x'?ev.clientX:ev.clientY,cross=ev=>axis==='x'?ev.clientY:ev.clientX,a=get(e),b=cross(e),sp=speedometer();let on=false,zero=0;
  const mv=ev=>{
    if(ev.pointerId!==e.pointerId)return;const d=get(ev)-a;
    if(!on){if(Math.hypot(d,cross(ev)-b)<8)return;if(Math.abs(d)<Math.abs(cross(ev)-b)||start?.(d)===false)return off();on=true;zero=d;el.setPointerCapture(e.pointerId)}
    sp.add(get(ev));move(d-zero);
  };
  const up=ev=>{if(ev.pointerId!==e.pointerId)return;const was=on;off();if(was){muteClick();end(ev.type==='pointercancel'?0:sp.get(),ev.type==='pointercancel')}};
  const off=()=>{on=false;el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up)};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
}
// Swipe a row to the left to remove it.
function swipeRow(e,row,remove){
  const over=row.querySelector('.over'),W=row.offsetWidth;let x=0;if(row.dataset.busy)return;
  const set=v=>{x=v;over.style.transform=v?`translate3d(${v}px,0,0)`:'';row.classList.toggle('far',v<-W*.5)};
  follow(e,row,{axis:'x',start:d=>d<0,move:d=>set(d>0?rubber(d,W):d),end:(v,cancel)=>{
    if(!cancel&&x<-24&&x+glide(v)<-W*.5){
      row.dataset.busy=1;const go=()=>{const a=row.animate([{height:row.offsetHeight+'px',opacity:1},{height:0,opacity:0}],{duration:calm()?1:180,easing:EASE_OUT,fill:'forwards'});a.onfinish=()=>{remove();a.cancel();delete row.dataset.busy;row.classList.remove('far');over.style.transform=''}};
      calm()?go():spring({from:x,to:-W,v:Math.min(0,v),response:.25,step:set,done:go});
    }else calm()?set(0):spring({from:x,to:0,v,damping:.9,response:.3,step:set});
  }});
}
// iPhone has no vibration for web apps, but a native switch gives a light tap when it flips.
const tapFeel=()=>{try{if(navigator.vibrate)navigator.vibrate(8);else document.querySelector('#feel')?.click()}catch{}};
function countUp(el){
  const n=+el.dataset.count;if(calm()||!n)return;const t0=performance.now(),D=750;
  const f=t=>{const p=clamp((t-t0)/D,0,1);el.textContent=Math.round(n*(1-(1-p)**4));if(p<1&&el.isConnected)requestAnimationFrame(f);else el.textContent=n};el.textContent=0;requestAnimationFrame(f);
}
