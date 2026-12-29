'use strict';
{ // Block scope: names such as `top` already exist on window.
/* ---------- State ---------- */
const KEY='kettlebell-log-v1';
const fresh=()=>({v:1,custom:{},hidden:[],routines:structuredClone(ROUTINES),sessions:[],cur:null,bells:[12],start:null,adaptOff:false,hinge:false,step:2.5,goal:3,sound:true,backup:null});
const num=(x,d=0)=>Number.isFinite(+x)&&x!==null&&x!==''?+x:d;
function clean(o){ // Accepts saved data or an imported file and returns a safe state.
  if(!o||typeof o!=='object'||!Array.isArray(o.sessions)||!Array.isArray(o.routines))throw Error('bad file');
  const target=t=>({sets:num(t?.sets,1),min:num(t?.min,1),max:num(t?.max,1),rest:num(t?.rest,120),note:String(t?.note??'')});
  const entry=e=>({ex:String(e.ex),target:target(e.target),kind:String(e.kind??''),from:num(e.from),buy:e.buy?num(e.buy):null,note:String(e.note??''),sets:(e.sets||[]).map(s=>({w:s.w===null?null:num(s.w),r:num(s.r),d:!!s.d}))});
  const session=s=>({id:String(s.id),rid:String(s.rid),name:String(s.name),t0:num(s.t0),t1:num(s.t1),note:String(s.note??''),entries:(s.entries||[]).map(entry)});
  const S={...fresh(),...o};
  S.sessions=o.sessions.map(session);
  S.routines=o.routines.map(r=>({id:String(r.id),name:String(r.name),on:!!r.on,items:(r.items||[]).map(i=>({ex:String(i.ex),...target(i),...(i.hinge?{hinge:true}:{})}))}));
  S.cur=o.cur?{...session(o.cur),i:num(o.cur.i),rest:o.cur.rest?{end:num(o.cur.rest.end)}:null}:null;
  S.bells=[...new Set((Array.isArray(o.bells)?o.bells:[12]).map(Number).filter(b=>b>0))].sort((a,b)=>a-b);if(!S.bells.length)S.bells=[12];
  S.custom=Object.fromEntries(Object.entries(o.custom||{}).map(([k,e])=>[k,{id:k,name:String(e.name),eq:['kb','cable','body'].includes(e.eq)?e.eq:'body',muscles:(e.muscles||[]).filter(m=>MUSCLES.includes(m)),side:!!e.side,video:/^[\w-]{11}$/.test(e.video)?e.video:'',channel:String(e.channel??''),cues:(e.cues||[]).map(String)}]));
  S.hidden=(Array.isArray(o.hidden)?o.hidden:[]).map(String);
  S.step=num(o.step,2.5);S.goal=num(o.goal,3);S.start=o.start?num(o.start):null;S.backup=o.backup?num(o.backup):null;
  return S;
}
const MUSCLES=['Legs','Glutes','Back','Chest','Shoulders','Arms','Core'];
const load=()=>{const t=localStorage.getItem(KEY);return t?clean(JSON.parse(t)):fresh()};
let S,brokenData=false;
try{S=load()}catch{S=fresh();brokenData=true;try{localStorage.setItem(KEY+'-broken',localStorage.getItem(KEY)||'')}catch{}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{toast('Could not save. Your phone storage may be full.')}};

/* ---------- Helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const kg=n=>String(+(+n).toFixed(2));
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const date=t=>new Date(t).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const base=Object.fromEntries(EXERCISES.map(e=>[e.id,e]));
const ex=id=>S.custom[id]||base[id]||{id,name:'Deleted exercise',eq:'body',muscles:[],side:false,video:'',channel:'',cues:[]};
const library=()=>[...EXERCISES.filter(e=>!S.custom[e.id]).map(e=>e),...Object.values(S.custom)].filter(e=>!S.hidden.includes(e.id)).sort((a,b)=>a.name.localeCompare(b.name));
const COLORS=[[6,'#77777a','#fff'],[8,'#ef8db3','#171718'],[12,'#1f5eff','#fff'],[16,'#ffc21a','#171718'],[20,'#7a48d8','#fff'],[24,'#187f47','#fff'],[28,'#f5762a','#171718'],[32,'#d22c2c','#fff']];
const color=w=>{const c=COLORS.find(c=>w<=c[0]);return c?[c[1],c[2]]:['#4a4a4e','#fff']};
const cvar=w=>{const[c,o]=color(w);return`--c:${c};--o:${o}`};
const range=t=>t.min===t.max?`${t.max}`:`${t.min}–${t.max}`;
const dose=(t,e)=>`${t.sets} × ${range(t)}${e.side?' per side':''}`;
const setText=(s,e)=>e.eq==='body'?`${s.r} reps`:`${kg(s.w)} kg × ${s.r}`;
const adapt=()=>!S.adaptOff&&weekNo(S.start,Date.now())<=2;
const sorted=()=>[...S.sessions].sort((a,b)=>b.t0-a.t0);
const thisWeek=()=>{const w=weekStart(Date.now());return S.sessions.filter(s=>s.t0>=w)};
function currentBell(){
  for(const s of sorted()){const w=s.entries.filter(e=>ex(e.ex).eq==='kb').flatMap(e=>e.sets.map(x=>x.w||0));if(w.length)return Math.max(...w)}
  return S.bells[0];
}
const I={
  today:'<path d="M9 9C5 3 8 3 12 3s7 0 3 6"/><circle cx="12" cy="15" r="6.5"/>',routines:'<path d="M4 6h16M4 12h16M4 18h10"/>',progress:'<path d="M5 20v-6M12 20V9M19 20V4"/>',library:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
  check:'<path d="M5 13l4.5 4.5L19 7"/>',back:'<path d="M15 5l-7 7 7 7"/>',down:'<path d="M5 9l7 7 7-7"/>',gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>',minus:'<path d="M5 12h14"/>',grab:'<path d="M4 9h16M4 15h16"/>'};
const svg=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const bellArt=w=>`<svg class="art" viewBox="0 0 200 240" aria-hidden="true"><defs><clipPath id="cb"><path d="M100 78a80 80 0 0 0-54 139q6 9 18 9h72q12 0 18-9a80 80 0 0 0-54-139z"/></clipPath></defs><g style="--d:color-mix(in srgb,var(--acc) 80%,#000);--s:color-mix(in srgb,var(--acc) 64%,#000)"><path d="M58 118C30 44 56 20 100 20s70 24 42 98" fill="none" stroke="var(--s)" stroke-width="27"/><path d="M55 112C32 44 58 17 100 17s62 17 48 70" fill="none" stroke="var(--d)" stroke-width="17"/><g clip-path="url(#cb)"><rect width="200" height="240" fill="var(--d)"/><path d="M200 60v180H40c90 0 130-70 118-160z" fill="var(--s)"/></g><circle cx="96" cy="156" r="45" fill="#fff"/><text x="96" y="173" text-anchor="middle" font-size="48" font-weight="800" fill="#171718">${kg(w)}</text></g></svg>`;
// Equipment symbols: a bell in its weight color, or a cable machine, or a push-up for bodyweight.
const CABLE='<svg class="eq" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 41h38M6 41V4h28M19 41V4"/><path d="M10 23h5M10 27.5h5M10 32h5M10 36.5h5" stroke-width="3.2"/><circle cx="33" cy="8" r="3.6" fill="var(--bg)"/><path d="M33 12v11l-6 8h12l-6-8"/></svg>';
const BODY='<svg class="eq" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="36.5" cy="13" r="4.3" fill="currentColor" stroke="none"/><path d="M30 19.5L17 26 5 33.5" stroke-width="5.4"/><path d="M29.5 20.5l3 7-1.5 7.5" stroke-width="3.6"/><path d="M3 38.5h38" stroke-width="2.4"/></svg>';
const dot=(e,w)=>{
  if(e.eq==='cable')return`<span class="eqw" role="img" aria-label="Cable machine">${CABLE}</span>`;
  if(e.eq!=='kb')return`<span class="eqw" role="img" aria-label="Bodyweight">${BODY}</span>`;
  const k=w??S.bells[0];
  return`<span class="eqw" role="img" aria-label="Kettlebell, ${kg(k)} kg"><svg class="eq" viewBox="0 0 44 44" style="${cvar(k)}"><path d="M14 20C8 8 12 3.5 22 3.5S36 8 30 20" fill="none" stroke="var(--c)" stroke-width="5"/><path d="M22 12.5a15 15 0 0 0-10.5 25.7q1.6 3.3 5 3.3h11q3.4 0 5-3.3A15 15 0 0 0 22 12.5z" fill="var(--c)"/><text x="22" y="32.6" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--o)">${kg(k)}</text></svg></span>`;
};
const thumb=e=>`<span class="th" ${e.video?`style="background-image:url(https://i.ytimg.com/vi/${e.video}/mqdefault.jpg)"`:''}></span>`;
const lastOf=id=>logs(S.sessions,id).at(-1);
const notesOf=id=>sorted().flatMap(s=>s.entries.filter(e=>e.ex===id&&e.note?.trim()).map(e=>({t:s.t0,note:e.note.trim()})));
const hint=t=>suggest(ex(t.ex).eq,t,lastOf(t.ex),S.bells,S.step);

/* ---------- Navigation ---------- */
let tab='today',stack=[],scrolls=[],ui={q:'',eq:'all',metric:null,pick:null,all:false},draft=null;
const top=()=>stack.at(-1);
function go(v){scrolls.push(scrollY);stack.push(v);window.history.pushState({n:stack.length},'');render();scrollTo(0,0)}
const back=()=>window.history.back();
addEventListener('popstate',()=>{closeSheet();if(stack.length){stack.pop();render();scrollTo(0,scrolls.pop()||0)}});
const head=(title,right='')=>`<div class="row"><button class="ic" data-a="back" aria-label="Back">${svg('back')}</button><span class="sp"></span>${right}</div><h1 class="gap">${title}</h1>`;

function render(){
  const v=top(),live=v?.t==='live',[c,o]=color(currentBellLive());
  const st=document.documentElement.style;st.setProperty('--acc',c);st.setProperty('--on',o);
  $('#app').innerHTML=(v?V[v.t](v):V[tab]())+(v?'':`<nav class="tabs" aria-label="Sections">${[['today','Today'],['routines','Routines'],['progress','Progress'],['library','Exercises']].map(([k,n])=>`<button data-a="tab" data-k="${k}" ${tab===k?'aria-current="page"':''}>${svg(k)}${n}</button>`).join('')}</nav>`);
  $('meta[name=theme-color]').content=!v&&tab==='today'?c:getComputedStyle(document.body).backgroundColor;
  if(!live)$('#bar').innerHTML='';
  syncPlayer();
  tick();
}
// The player lives outside #app, so logging a set never reloads the video.
function syncPlayer(){
  const el=$('#player'),E=top()?.t==='live'&&S.cur?.entries[S.cur.i],e=E&&ui.vid===E.ex?ex(E.ex):null;
  document.body.classList.toggle('watching',!!e?.video);
  if(!e?.video){ui.vid=null;el.innerHTML='';delete el.dataset.v;return}
  if(el.dataset.v===e.video)return;
  el.dataset.v=e.video;
  el.innerHTML=`<iframe src="${embed(e.video)}&mute=1" title="${esc(e.name)}, technique video" ${FRAME}></iframe><button data-a="unwatch">Close video</button>`;
}
const embed=v=>`https://www.youtube-nocookie.com/embed/${v}?autoplay=1&playsinline=1&rel=0`;
const FRAME='allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"';
const currentBellLive=()=>{const e=S.cur?.entries[S.cur.i];return top()?.t==='live'&&e&&ex(e.ex).eq==='kb'&&e.sets[0]?.w?e.sets[0].w:currentBell()};

/* ---------- Views ---------- */
const V={
today(){
  const r=nextRoutine(S.routines,S.sessions),n=thisWeek().length,w=weekNo(S.start,Date.now()),bell=currentBell(),on=color(bell)[1];
  const days=`<div class="days" aria-hidden="true">${Array.from({length:S.goal},(_,i)=>`<i class="${i<n?'d':''}"></i>`).join('')}</div><p style="font-size:14px;max-width:45%">${n} of ${plural(S.goal,'session')} this week</p>`;
  const name=S.cur?S.cur.name:r?r.name:'No routine';
  let h=`<section class="hero ${on!=='#fff'?'dk':''} ${name.length>8?'long':''}"><p>${S.cur?'In progress':'Up next'}</p><h1>${esc(name)}</h1>${days}${bellArt(bell)}<button class="ic" data-a="settings" aria-label="Settings">${svg('gear')}</button><button class="cta" style="margin-top:auto" data-a="${S.cur?'resume':r?'start':'tab'}" data-k="routines" ${r&&!S.cur?`data-id="${esc(r.id)}"`:''}>${S.cur?'Resume workout':r?'Start workout':'Create a routine'}</button></section>`;
  if(brokenData)h+=`<div class="goal"><b class="warn">Saved data could not be read</b><p class="m">A copy was kept on this phone. If you have a backup file, import it in Settings.</p></div>`;
  if(!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches)h+=`<div class="goal"><b>Add it to your Home Screen first</b><p class="m">In Safari, tap Share, then Add to Home Screen. Log your workouts from that icon, because Safari keeps its data separately.</p></div>`;
  if(adapt())h+=`<div class="goal"><b>Week ${w} of 2, easing in</b><p class="m">Mostly 2 sets per exercise. Stop when you could still do about 3 more reps.</p></div>`;
  else{
    if(!S.hinge&&S.routines.some(r=>r.items.some(i=>i.hinge)))h+=`<div class="goal"><b>Is your hinge solid?</b><p class="m">If deadlifts feel easy and your back stays flat, move on to swings.</p><button class="pill" data-a="hingeOn">Switch to swings</button></div>`;
    h+=`<div class="goal"><b>Full sets</b><p class="m">Stop when you could still do 1 or 2 more reps. End the exercise if you feel sharp or radiating pain.</p></div>`;
  }
  if(S.sessions.length>=6&&(!S.backup||Date.now()-S.backup>30*DAY))h+=`<div class="goal"><b>Back up your log</b><p class="m">Your history lives only on this phone. Save a copy to Files.</p><button class="pill" data-a="export">Save backup</button></div>`;
  if(r&&!S.cur){
    h+=`<div class="gap">${r.items.map(i=>{const t=plan(i,adapt(),S.hinge),e=ex(t.ex),s=hint(t);return`<button class="it" data-a="exercise" data-id="${esc(t.ex)}">${dot(e,s.w)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${dose(t,e)}${e.eq==='cable'&&s.w!==null?`, ${kg(s.w)} kg`:''}${t.note?`. ${esc(t.note)}`:''}</span></span></button>`}).join('')}</div>`;
    const rest=S.routines.filter(x=>x.id!==r.id&&x.items.length);
    if(rest.length)h+=`<h3>Do another one instead</h3><div class="row wrap">${rest.map(x=>`<button class="pill" data-a="start" data-id="${esc(x.id)}">${esc(x.name)}</button>`).join('')}</div>`;
  }
  return h;
},
live(){
  const c=S.cur;if(!c)return V.today();
  const E=c.entries[c.i];
  let h=`<div class="row"><button class="ic" data-a="back" aria-label="Minimize workout">${svg('down')}</button><b class="n" id="clock"></b><span class="sp"></span><button class="pill" data-a="finish">Finish</button></div>`;
  if(E){
    const e=ex(E.ex),L=lastOf(E.ex),nw=e.eq==='body',done=E.sets.every(s=>s.d);
    const tips={first:e.eq==='kb'?`First time. Start with ${kg(E.sets[0]?.w||S.bells[0])} kg and note how it feels.`:e.eq==='cable'?`First time. Pick a weight you could lift about ${E.target.min+3} times.`:'First time. Do clean reps and note where you stop.',
      up:`You hit ${E.target.max} reps in every set with ${kg(E.from)} kg. Time to go heavier.`,
      maxed:`You have reached the top of the range. Lower more slowly or add a pause.${E.buy?` ${kg(E.buy)} kg is the next bell to buy.`:''}`,
      reps:`Try to add a rep. When every set reaches ${E.target.max}, go heavier.`};
    h+=`<h1 style="margin-top:18px">${esc(e.name)}</h1><p class="m" style="margin-top:6px">${dose(E.target,e)}${E.target.note?`. ${esc(E.target.note)}`:''}</p>
    ${e.video&&ui.vid!==E.ex?`<button class="watch" data-a="watch"><span class="th" style="background-image:url(https://i.ytimg.com/vi/${e.video}/mqdefault.jpg)"><i><svg viewBox="0 0 24 24"><path d="M4 2l18 10L4 22z"/></svg></i></span><span class="sp"><b>Watch technique</b><span class="m">${esc(e.channel||'YouTube')}</span></span></button>`:''}
    <div class="row wrap gap">${e.cues.length?`<button class="pill" data-a="cues" aria-expanded="${!!ui.cues}">${ui.cues?'Hide key points':'Key points'}</button>`:''}<button class="pill" data-a="swap">Swap</button></div>
    ${ui.cues&&e.cues.length?`<ul class="gap">${e.cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}
    ${tips[E.kind]?`<div class="goal"><b>${{first:'Find your starting point',up:'Go up in weight',maxed:'Make it harder',reps:'Goal for today'}[E.kind]}</b><p class="m">${tips[E.kind]}</p></div>`:''}
    <div class="set hd ${nw?'nw':''}" style="margin-top:20px"><span></span><span>Last time</span>${nw?'':'<span>Weight</span>'}<span>Reps</span><span></span></div>
    ${E.sets.map((s,j)=>`<div class="set ${nw?'nw':''} ${s.d?'done':''}"><b>${j+1}</b><span class="m n">${L?.sets[j]?(nw?L.sets[j].r:`${kg(L.sets[j].w)} × ${L.sets[j].r}`):'–'}</span>${nw?'':`<button class="v n" data-a="editSet" data-j="${j}" aria-label="Weight, set ${j+1}">${s.w===null?'?':kg(s.w)}</button>`}<button class="v n" data-a="editSet" data-j="${j}" aria-label="Reps, set ${j+1}">${s.r}</button><button class="ok" data-a="check" data-j="${j}" aria-pressed="${s.d}" aria-label="Complete set ${j+1}">${svg('check')}</button></div>`).join('')}
    <div class="row gap"><button class="pill" data-a="addSet">Add set</button></div>
    <label class="field">Notes<textarea id="enote" class="short" data-enote="${c.i}" placeholder="Seat height, grip, how it felt">${esc(E.note)}</textarea></label>${(p=>p?`<p class="m old"><b>Last note, ${date(p.t)}:</b> ${esc(p.note)}</p>`:'')(notesOf(E.ex)[0])}`;
    const nx=c.entries.findIndex((x,k)=>k!==c.i&&x.sets.some(s=>!s.d));
    if(done)h+=nx<0?`<button class="cta" style="margin-top:20px" data-a="finish">Finish workout</button>`:`<button class="cta" style="margin-top:20px" data-a="open" data-i="${nx}">Next: ${esc(ex(c.entries[nx].ex).name)}</button>`;
  }
  h+=`<h3>All exercises</h3>${c.entries.map((x,k)=>{const e=ex(x.ex),d=x.sets.filter(s=>s.d).length;return k===c.i?'':`<button class="it" data-a="open" data-i="${k}">${dot(e,x.sets[0]?.w)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${d?`${d} of ${plural(x.sets.length,'set')} done`:dose(x.target,e)}</span></span>${d===x.sets.length?`<span class="fin" role="img" aria-label="Done">${svg('check')}</span>`:''}</button>`}).join('')}
  <div class="row gap wrap"><button class="pill" data-a="addLive">Add exercise</button><button class="pill warn" data-a="discard">Discard workout</button></div>`;
  return h;
},
summary({id}){
  const s=S.sessions.find(x=>x.id===id);if(!s)return V.today();
  const R=records(S.sessions,s),sets=s.entries.flatMap(e=>e.sets);
  return`<h1>${esc(s.name)} done</h1><p class="m" style="margin-top:6px">${date(s.t0)}</p>
  <div class="stat n"><div><b>${Math.max(1,Math.round((s.t1-s.t0)/6e4))}</b><span class="m">minutes</span></div><div><b>${sets.length}</b><span class="m">sets</span></div><div><b>${sets.reduce((a,x)=>a+x.r,0)}</b><span class="m">reps</span></div></div>
  ${R.length?`<h3>New records</h3>${R.map(recRow).join('')}`:S.sessions.length===1?`<div class="goal"><b>This is your starting point</b><p class="m">Records and charts compare against today from now on.</p></div>`:''}
  <label class="field">Notes<textarea id="note" data-note="${esc(id)}" placeholder="Energy, soreness, anything to remember">${esc(s.note)}</textarea></label>
  <button class="cta" style="margin-top:20px" data-a="back">Done</button>`;
},
routines(){
  return`<div class="row"><h1 class="sp">Routines</h1><button class="pill" data-a="newRoutine">New</button></div><div class="gap">${S.routines.map(r=>`<button class="it" data-a="routine" data-id="${esc(r.id)}"><span class="sp"><b>${esc(r.name)}</b><span class="m">${plural(r.items.length,'exercise')}${r.on?', in rotation':''}</span></span></button>`).join('')||'<p class="m">No routines yet. Create one to start training.</p>'}</div><p class="m gap">Routines in rotation take turns on the Today screen.</p>`;
},
routine({id}){
  const r=S.routines.find(x=>x.id===id);if(!r)return V.routines();
  return head(esc(r.name)||'Untitled',`<button class="pill" data-a="start" data-id="${esc(id)}" ${r.items.length?'':'hidden'}>Start</button>`)+
  `<label class="field">Name<input id="rname" value="${esc(r.name)}" data-rname="${esc(id)}" autocomplete="off"></label>
  <div class="row gap"><button class="pill" data-a="rot" data-id="${esc(id)}" aria-pressed="${r.on}">${r.on?'In rotation':'Not in rotation'}</button></div>
  <h3>Exercises</h3><div id="items">${r.items.map((i,k)=>{const e=ex(i.ex);return`<div class="it" data-k="${k}"><button class="grab" aria-label="Move ${esc(e.name)}. Use the arrow keys.">${svg('grab')}</button><button class="hit" data-a="item" data-k="${k}"><b>${esc(e.name)}</b><span class="m">${dose(i,e)}, ${i.rest} s rest${i.hinge&&!S.hinge?'. Deadlifts for now':''}</span></button><button class="ic" data-a="delItem" data-k="${k}" aria-label="Remove ${esc(e.name)}">${svg('minus')}</button></div>`}).join('')}</div>
  <button class="cta" style="margin-top:20px" data-a="addItem">Add exercise</button>
  <div class="row wrap gap"><button class="pill" data-a="dupRoutine">Duplicate</button><button class="pill warn" data-a="delRoutine">Delete routine</button></div>`;
},
progress(){
  const ids=[...new Set(sorted().flatMap(s=>s.entries.filter(e=>e.sets.length).map(e=>e.ex)))];
  if(!ids.length)return`<h1>Progress</h1><div class="goal" style="margin-top:22px"><b>Your first session starts the chart</b><p class="m">Each bar will be one session, in the color of the bell you used. Reps climb, then start over in a new color when you move up.</p></div>`;
  const id=ids.includes(ui.pick)?ui.pick:ids[0],e=ex(id),wk=thisWeek(),t0=weekStart(Date.now());
  const weeks=Array.from({length:8},(_,k)=>{const d=new Date(t0);d.setDate(d.getDate()-7*(7-k));const a=d.getTime();d.setDate(d.getDate()+7);return S.sessions.filter(s=>s.t0>=a&&s.t0<d.getTime()).length});
  const R=sorted().flatMap(s=>records(S.sessions,s).map(r=>({...r,t:s.t0}))).slice(0,5),list=sorted();
  return`<h1>Progress</h1><div class="row" style="margin-top:18px"><b class="sp" style="font-size:19px">${esc(e.name)}</b><button class="pill" data-a="pickChart">Change</button></div>${chart(id)}
  <h3>Training days per muscle, this week</h3>${MUSCLES.map(m=>{const n=new Set(wk.filter(s=>s.entries.some(e=>e.sets.length&&ex(e.ex).muscles.includes(m))).map(s=>dayStart(s.t0))).size;return`<div class="mus"><span>${m}</span><div><i class="${n>0?'f':''}"></i><i class="${n>1?'f':''}"></i></div><span class="m n">${n} of 2</span></div>`}).join('')}
  <h3>Sessions per week</h3><div class="wk" role="img" aria-label="Sessions in the last 8 weeks: ${weeks.join(', ')}">${weeks.map(n=>`<div>${Array.from({length:Math.max(n,S.goal)},(_,k)=>`<i class="${Math.max(n,S.goal)-k<=n?'f':''}"></i>`).join('')}<span class="n">${n}</span></div>`).join('')}</div><p class="m" style="margin-top:4px">Last 8 weeks. This week is on the right.</p>
  ${R.length?`<h3>Latest records</h3>${R.map(recRow).join('')}`:''}
  <h3>History</h3>${(ui.all?list:list.slice(0,8)).map(s=>`<button class="it" data-a="session" data-id="${esc(s.id)}"><span class="sp"><b>${esc(s.name)}</b><span class="m">${date(s.t0)}, ${plural(s.entries.reduce((a,e)=>a+e.sets.length,0),'set')}</span></span></button>`).join('')}${!ui.all&&list.length>8?`<button class="pill gap" data-a="allHist">Show all ${list.length}</button>`:''}`;
},
session({id}){
  const s=S.sessions.find(x=>x.id===id);if(!s)return V.progress();
  return head(esc(s.name))+`<p class="m" style="margin-top:6px">${date(s.t0)}, ${Math.max(1,Math.round((s.t1-s.t0)/6e4))} min. Tap a set to correct it.</p>
  ${s.entries.map((en,i)=>{const e=ex(en.ex);return`<h3>${esc(e.name)}</h3><div class="row wrap">${en.sets.map((x,j)=>`<button class="pill n" data-a="editOld" data-id="${esc(id)}" data-i="${i}" data-j="${j}">${setText(x,e)}</button>`).join('')}</div><textarea class="short gap" id="on${i}" data-onote="${i}" data-id="${esc(id)}" aria-label="Notes for ${esc(e.name)}" placeholder="Notes for this exercise">${esc(en.note)}</textarea>`}).join('')}
  <label class="field">Workout notes<textarea id="note" data-note="${esc(id)}">${esc(s.note)}</textarea></label><button class="pill warn gap" data-a="delSession" data-id="${esc(id)}">Delete session</button>`;
},
library(){
  return`<div class="row"><h1 class="sp">Exercises</h1><button class="pill" data-a="newEx">New</button></div><input id="q" class="gap" type="search" placeholder="Search exercises" aria-label="Search exercises" value="${esc(ui.q)}" autocomplete="off">${filters()}<div id="list">${libList()}</div>`;
},
exercise({id}){
  const e=ex(id);
  return head(esc(e.name),`<button class="pill" data-a="editEx" data-id="${esc(id)}">Edit</button>`)+
  `<p class="m" style="margin-top:6px">${[{kb:'Kettlebell',cable:'Cable',body:'Bodyweight'}[e.eq],...e.muscles].map(esc).join(', ')}</p>
  ${e.video?`<button class="vid" data-a="play" data-v="${e.video}" aria-label="Play technique video" style="background-image:url(https://i.ytimg.com/vi/${e.video}/hqdefault.jpg)"><i><svg viewBox="0 0 24 24"><path d="M4 2l18 10L4 22z"/></svg></i></button><p class="m">${e.channel?`Video by ${esc(e.channel)}. `:''}<a href="https://www.youtube.com/watch?v=${e.video}" target="_blank" rel="noopener">Open in YouTube</a></p>`:`<div class="goal"><b>No video yet</b><p class="m">Tap Edit to add a YouTube link.</p></div>`}
  ${e.cues.length?`<h3>Key points</h3><ul>${e.cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}
  ${(N=>N.length?`<h3>Your notes</h3>${N.slice(0,10).map(n=>`<div class="note"><span class="m">${date(n.t)}</span><p>${esc(n.note)}</p></div>`).join('')}`:'')(notesOf(id))}
  ${lastOf(id)?`<h3>Your progress</h3>${chart(id)}`:''}`;
},
editEx(){
  const d=draft;
  return head(d.isNew?'New exercise':'Edit exercise')+`<label class="field">Name<input id="xname" data-d="name" value="${esc(d.name)}" autocomplete="off"></label>
  <div class="field">Equipment<div class="row wrap">${[['kb','Kettlebell'],['cable','Cable'],['body','Bodyweight']].map(([k,n])=>`<button class="pill" data-a="dEq" data-k="${k}" aria-pressed="${d.eq===k}">${n}</button>`).join('')}</div></div>
  <div class="field">Muscles<div class="row wrap">${MUSCLES.map(m=>`<button class="pill" data-a="dMus" data-k="${m}" aria-pressed="${d.muscles.includes(m)}">${m}</button>`).join('')}</div></div>
  <div class="field">Counting<div class="row wrap"><button class="pill" data-a="dSide" aria-pressed="${!d.side}">Total reps</button><button class="pill" data-a="dSide" data-k="1" aria-pressed="${d.side}">Reps per side</button></div></div>
  <label class="field">YouTube link<input id="xurl" data-d="url" type="url" inputmode="url" value="${esc(d.url)}" placeholder="https://youtu.be/…" autocomplete="off"></label>
  <label class="field">Key points, one per line<textarea id="xcues" data-d="cues">${esc(d.cues)}</textarea></label>
  <button class="cta" style="margin-top:22px" data-a="saveEx">Save exercise</button>${d.isNew?'':`<button class="pill warn gap" data-a="delEx">Remove from library</button>`}`;
},
settings(){
  const step=(n,k,v,a,b)=>`<div class="step"><span class="sp">${n}</span><button class="ic" data-a="setN" data-k="${k}" data-v="${a}" aria-label="Less">${svg('minus')}</button><b class="n">${v}</b><button class="ic" data-a="setN" data-k="${k}" data-v="${b}" aria-label="More"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button></div>`;
  const steps=[1,2,2.5,5,10],si=Math.max(0,steps.indexOf(S.step));
  return head('Settings')+`<h3>Bells you own (kg)</h3><p class="m">The app only suggests bells you have. Add the 16 when you buy it.</p><div class="bells own">${[...new Set([...BELLS,...S.bells])].sort((a,b)=>a-b).map(b=>`<button class="bell n" style="${cvar(b)}" data-a="own" data-k="${b}" aria-pressed="${S.bells.includes(b)}" aria-label="${b} kilos">${b}</button>`).join('')}</div>
  <h3>Training</h3>${step('Sessions per week','goal',S.goal,Math.max(1,S.goal-1),Math.min(7,S.goal+1))}${step('Cable weight jump','step',`${S.step} kg`,steps[Math.max(0,si-1)],steps[Math.min(steps.length-1,si+1)])}
  <div class="step"><span class="sp">Two easier weeks</span><button class="pill" data-a="adaptT" aria-pressed="${adapt()}">${adapt()?'On':'Off'}</button></div>
  <div class="step"><span class="sp">Swings instead of deadlifts</span><button class="pill" data-a="hingeT" aria-pressed="${S.hinge}">${S.hinge?'On':'Off'}</button></div>
  <div class="step"><span class="sp">Sound when rest ends</span><button class="pill" data-a="soundT" aria-pressed="${S.sound}">${S.sound?'On':'Off'}</button></div>
  <h3>Your data</h3><p class="m">Everything stays on this phone. Deleting the app deletes your log, so save a backup now and then.${S.backup?` Last backup: ${date(S.backup)}.`:''}</p><div class="row wrap gap"><button class="pill" data-a="export">Save backup</button><button class="pill" data-a="import">Import backup</button><button class="pill warn" data-a="erase">Erase all</button></div><input type="file" id="file" accept=".json,application/json" hidden>
  <h3>What the research says</h3>${SOURCES.map(([t,d,s,u])=>`<div style="padding:10px 0"><b>${t}</b><p>${d}</p><a class="m" href="${u}" target="_blank" rel="noopener">${s}</a></div>`).join('')}<p class="m gap">The A/B plan follows these principles, but it has not been tested as a program.</p>`;
}};
const recRow=r=>{const e=ex(r.ex);return`<button class="it" data-a="exercise" data-id="${esc(r.ex)}">${dot(e,r.w)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${e.eq==='body'?`${r.r} reps in a set`:r.kind==='weight'?`${kg(r.w)} kg, your heaviest yet`:`${r.r} reps with ${kg(r.w)} kg`}${r.t?`, ${date(r.t)}`:''}</span></span></button>`};
const filters=()=>`<div class="scrollx">${[['all','All'],['kb','Kettlebell'],['cable','Cable'],['body','Bodyweight']].map(([k,n])=>`<button class="pill" data-a="eq" data-k="${k}" aria-pressed="${ui.eq===k}">${n}</button>`).join('')}</div>`;
const found=()=>{const q=ui.q.trim().toLowerCase();return library().filter(e=>(ui.eq==='all'||e.eq===ui.eq)&&(!q||[e.name,...e.muscles,e.channel].join(' ').toLowerCase().includes(q)))};
const libList=(a='exercise')=>found().map(e=>`<button class="it" data-a="${a}" data-id="${esc(e.id)}">${thumb(e)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${esc(e.muscles.join(', '))}</span></span></button>`).join('')||'<p class="m gap">Nothing matches. Try another word or create the exercise.</p>';

function chart(id){
  const e=ex(id),side=e.side?2:1,P=logs(S.sessions,id).slice(-10).map(h=>{const b=best(h.sets);return{id:h.s.id,t:h.s.t0,w:b.w,reps:b.r,weight:b.w,volume:h.sets.reduce((a,s)=>a+(e.eq==='body'?1:s.w||0)*s.r*side,0)}});
  const ms=e.eq==='body'?['reps','volume']:['reps','weight','volume'],m=ms.includes(ui.metric)?ui.metric:e.eq==='cable'?'weight':'reps';
  const max=Math.max(...P.map(p=>p[m]),1),col=p=>e.eq==='kb'?cvar(p.w):'--c:var(--ink);--o:var(--bg)';
  const short=v=>v>=1000?(v/1000).toFixed(1)+'k':kg(v);
  const g=[];if(e.eq!=='body')for(const p of P){const l=g.at(-1);l&&l.w===p.w?l.n++:g.push({w:p.w,n:1})}
  const text={reps:`Reps in your best set${e.side?', per side':''}`,weight:'Heaviest weight, in kg',volume:e.eq==='body'?'Total reps':'Total kg lifted (weight × reps)'}[m];
  return`<p class="m" style="margin-top:4px">${text}. One bar per session.</p><div class="bars n">${P.map(p=>`<button data-a="session" data-id="${esc(p.id)}" style="height:${Math.max(16,p[m]/max*100)}%;${col(p)}" aria-label="${date(p.t)}: ${kg(p[m])}">${short(p[m])}</button>`).join('')}</div>
  ${m==='reps'&&g.length?`<div class="axis m n">${g.map(x=>`<span style="flex:${x.n};max-width:${x.n*70}px">${kg(x.w)}${x.n>1||g.length<4?' kg':''}</span>`).join('')}</div>`:''}
  <div class="row gap">${ms.map(k=>`<button class="pill" data-a="metric" data-k="${k}" aria-pressed="${m===k}">${{reps:'Reps',weight:'Weight',volume:'Volume'}[k]}</button>`).join('')}</div>`;
}

/* ---------- Sheets and toast ---------- */
let sheetFn=null,focusBack=null;
function sheet(fn,still){
  const el=$('#sheet');if(!sheetFn)focusBack=document.activeElement;
  sheetFn=fn;const y=$('.panel',el)?.scrollTop||0;
  el.className=still?'still':'';el.innerHTML=`<button class="dim" data-a="close" aria-label="Close" tabindex="-1"></button><div class="panel" role="dialog" aria-modal="true" tabindex="-1">${fn()}</div>`;
  el.hidden=false;document.body.style.overflow='hidden';$('#app').inert=true;
  const p=$('.panel',el);if(still)p.scrollTop=y;else p.focus({preventScroll:true});
}
const resheet=()=>sheet(sheetFn,true);
function closeSheet(){if(!sheetFn)return;sheetFn=null;pend=null;$('#sheet').hidden=true;$('#sheet').innerHTML='';document.body.style.overflow='';$('#app').inert=false;focusBack?.isConnected&&focusBack.focus({preventScroll:true})}
let pend=null; // What the open sheet is editing, or the action it confirms.
const ask=(title,text,label,fn)=>{sheet(()=>`<h2>${title}</h2><p class="m" style="font-size:16px">${text}</p><button class="cta" style="margin-top:20px" data-a="yes">${label}</button><button class="cta alt" style="margin-top:10px" data-a="close">Cancel</button>`);pend={fn}};
let toastT,undoFn;
function toast(t,undo){undoFn=undo;const el=$('#toast');el.innerHTML=`<span>${esc(t)}</span>${undo?'<button data-a="undo">Undo</button>':''}`;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),undo?6000:3000)}
const stepper=(label,k,v,sm)=>`<b>${label}</b><div class="big ${sm?'sm':''}"><button data-a="bump" data-k="${k}" data-v="-1" aria-label="Less">−</button><input class="n" id="p-${k}" data-p="${k}" inputmode="decimal" value="${v===null?'':kg(v)}" placeholder="0" aria-label="${label}" autocomplete="off"><button data-a="bump" data-k="${k}" data-v="1" aria-label="More">+</button></div>`;
function setSheet(set,e,n,onSave,onDel){
  sheet(()=>`<h2>${esc(e.name)}</h2><p class="m" style="margin-bottom:18px">Set ${n}</p>${stepper(e.side?'Reps per side':'Reps','r',pend?pend.r:set.r)}
  ${e.eq==='kb'?`<b>Bell (kg)</b><div class="bells">${[...new Set([...S.bells,...(set.w?[set.w]:[])])].sort((a,b)=>a-b).map(b=>`<button class="bell n" style="${cvar(b)}" data-a="bell" data-k="${b}" aria-pressed="${b===(pend?pend.w:set.w)}" aria-label="${b} kilos">${b}</button>`).join('')}<button class="pill" data-a="moreBells">Add bell</button></div>`:e.eq==='cable'?stepper('Weight (kg)','w',pend?pend.w:set.w,1):''}
  <button class="cta" data-a="saveSet">Save set</button>${onDel?`<button class="cta alt" style="margin-top:10px" data-a="delSet">Remove set</button>`:''}`);
  pend={r:set.r,w:set.w,eq:e.eq,onSave,onDel};
}
const picker=(title,action)=>{ui.q='';ui.eq='all';pickA=action;sheet(()=>`<h2>${title}</h2><input id="pq" class="gap" type="search" placeholder="Search exercises" aria-label="Search exercises" value="${esc(ui.q)}" autocomplete="off">${filters()}<div id="plist">${libList(action)}</div>`)};
let pickA='exercise';

/* ---------- Workout ---------- */
const makeEntry=t=>{const s=hint(t);return{ex:t.ex,target:{sets:t.sets,min:t.min,max:t.max,rest:t.rest,note:t.note||''},kind:s.kind,from:s.from||0,buy:s.buy||null,note:'',sets:s.reps.map(r=>({w:s.w,r,d:false}))}};
const defaultT=id=>({ex:id,sets:adapt()?2:3,min:8,max:12,rest:120,note:''});
function start(id){
  const r=S.routines.find(x=>x.id===id);if(!r)return;
  S.cur={id:uid(),rid:r.id,name:r.name,t0:Date.now(),t1:0,note:'',i:0,rest:null,entries:r.items.map(i=>makeEntry(plan(i,adapt(),S.hinge)))};
  save();go({t:'live'});
}
function finish(){
  const c=S.cur,entries=c.entries.map(e=>({...e,sets:e.sets.filter(s=>s.d)})).filter(e=>e.sets.length||e.note?.trim());
  const s={id:c.id,rid:c.rid,name:c.name,t0:c.t0,t1:Date.now(),note:'',entries};
  S.sessions.push(s);S.start??=s.t0;S.cur=null;save();
  navigator.storage?.persist?.().catch(()=>{});
  stack[stack.length-1]={t:'summary',id:s.id};render();scrollTo(0,0);
}
const replaceTop=()=>{render()};
let ctx,wake;
const audio=()=>{try{ctx??=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume()}catch{}};
function beep(){if(!S.sound||!ctx)return;[0,.22,.44].forEach((d,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+d;o.frequency.value=i===2?1175:880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.21)})}
async function awake(on){try{if(on&&!wake&&document.visibilityState==='visible'){wake=await navigator.wakeLock?.request('screen');wake?.addEventListener('release',()=>wake=null)}else if(!on&&wake){await wake.release();wake=null}}catch{}}
function tick(){
  const live=top()?.t==='live'&&S.cur,bar=$('#bar');awake(!!live);
  if(S.cur?.rest&&S.cur.rest.end<=Date.now()){const late=Date.now()-S.cur.rest.end;S.cur.rest=null;save();if(late<3000){beep();navigator.vibrate?.([200,100,200])}if(live)toast('Rest is over. Next set.')}
  if(!live){if(bar.innerHTML)bar.innerHTML='';return}
  const cl=$('#clock');if(cl)cl.textContent=mmss((Date.now()-S.cur.t0)/1000);
  const r=S.cur.rest;
  if(!r){if(bar.innerHTML)bar.innerHTML='';return}
  if(!$('#left'))bar.innerHTML='<div class="sp"><span style="font-size:14px">Rest</span><strong class="n" id="left"></strong></div><button data-a="rest" data-k="15">+15 s</button><button data-a="rest" data-k="0">Skip</button>';
  $('#left').textContent=mmss(Math.ceil((r.end-Date.now())/1000));
}
setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')tick()});

/* ---------- Actions ---------- */
const entry=()=>S.cur.entries[S.cur.i],routine=()=>S.routines.find(r=>r.id===top().id);
const removable=(list,x,msg)=>{const i=list.indexOf(x);list.splice(i,1);save();toast(msg,()=>{list.splice(Math.min(i,list.length),0,x);save();render()})};
const A={
  tab(d){tab=d.k;ui.q='';ui.eq='all';render();scrollTo(0,0)},back,close:closeSheet,
  undo(){$('#toast').classList.remove('on');undoFn?.()},
  yes(){const f=pend.fn;closeSheet();f()},
  settings(){go({t:'settings'})},resume(){audio();go({t:'live'})},
  start(d){audio();if(S.cur)return ask('Workout in progress',`Resume ${esc(S.cur.name)} or finish it before starting another.`,'Resume',()=>go({t:'live'}));start(d.id)},
  hingeOn(){S.hinge=true;save();render();toast('Swings are now in Day B.',()=>{S.hinge=false;save();render()})},
  exercise(d){ui.metric=null;closeSheet();go({t:'exercise',id:d.id})},session(d){go({t:'session',id:d.id})},routine(d){go({t:'routine',id:d.id})},
  open(d){S.cur.i=+d.i;save();render();scrollTo(0,0)},
  check(d){
    audio();const E=entry(),s=E.sets[d.j];
    if(!s.d&&s.w===null)return A.editSet(d,null,true);
    s.d=!s.d;
    const more=S.cur.entries.some(e=>e.sets.some(x=>!x.d));
    S.cur.rest=s.d&&more&&E.target.rest?{end:Date.now()+E.target.rest*1000}:null;save();render();
  },
  editSet(d,_,then){
    const E=entry(),j=+d.j,s=E.sets[j],e=ex(E.ex);
    setSheet(s,e,j+1,v=>{const w0=s.w;s.r=v.r;s.w=v.w;E.sets.forEach((x,k)=>{if(k>j&&!x.d&&x.w===w0)x.w=v.w});save();render();if(then&&s.w!==null)A.check(d)},E.sets.length>1?()=>removable(E.sets,s,'Set removed'):null);
  },
  editOld(d){
    const s=S.sessions.find(x=>x.id===d.id),E=s.entries[d.i],x=E.sets[d.j];
    setSheet(x,ex(E.ex),+d.j+1,v=>{x.r=v.r;x.w=v.w;save();render()},E.sets.length>1?()=>removable(E.sets,x,'Set removed'):null);
  },
  bump(d){const k=d.k,by=k==='r'||k==='sets'||k==='min'||k==='max'?1:k==='rest'?15:S.step;pend[k]=Math.max(k==='sets'||k==='min'||k==='max'?1:0,(pend[k]||0)+by*d.v);$('#p-'+k).value=kg(pend[k])},
  bell(d){pend.w=+d.k;document.querySelectorAll('#sheet .bell').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===d.k))},
  moreBells(){closeSheet();go({t:'settings'})},
  saveSet(){const p=pend;if(p.eq==='cable'&&!(p.w>0))return toast('Enter the weight first.');closeSheet();p.onSave({r:Math.round(p.r),w:p.eq==='body'?0:p.w})},
  delSet(){const f=pend.onDel;closeSheet();f();render()},
  addSet(){const E=entry(),l=E.sets.at(-1);E.sets.push({w:l.w,r:l.r,d:false});save();render()},
  rest(d){if(+d.k&&S.cur.rest)S.cur.rest.end+=15000;else S.cur.rest=null;save();tick()},
  watch(){if(!navigator.onLine)return toast('Videos need an internet connection.');ui.vid=entry().ex;render();scrollTo(0,0)},
  unwatch(){ui.vid=null;keep()},cues(){ui.cues=!ui.cues;keep()},
  swap(){picker('Swap exercise','swapTo')},
  swapTo(d){const E=entry(),n=makeEntry({...E.target,ex:d.id,sets:E.sets.length,note:''});closeSheet();if(E.sets.some(s=>s.d)){S.cur.entries.splice(S.cur.i+1,0,n);E.sets=E.sets.filter(s=>s.d);S.cur.i++}else S.cur.entries[S.cur.i]=n;save();render();scrollTo(0,0)},
  addLive(){picker('Add exercise','addLiveTo')},
  addLiveTo(d){closeSheet();S.cur.entries.push(makeEntry(defaultT(d.id)));S.cur.i=S.cur.entries.length-1;save();render();scrollTo(0,0)},
  finish(){
    const all=S.cur.entries.flatMap(e=>e.sets),left=all.filter(s=>!s.d).length;
    if(left===all.length)return ask('Nothing logged yet','Check off at least one set to save this workout, or discard it.','Discard workout',A.drop);
    left?ask('Finish now?',`${plural(left,'set')} not checked off. ${left===1?'It':'They'} will not be saved.`,'Finish workout',finish):finish();
  },
  discard(){ask('Discard this workout?','The sets you logged today will be lost.','Discard workout',A.drop)},
  drop(){S.cur=null;save();back()},
  allHist(){ui.all=true;render()},metric(d){ui.metric=d.k;const y=scrollY;render();scrollTo(0,y)},
  pickChart(){const ids=[...new Set(S.sessions.flatMap(s=>s.entries.filter(e=>e.sets.length).map(e=>e.ex)))].sort((a,b)=>ex(a).name.localeCompare(ex(b).name));sheet(()=>`<h2>Choose an exercise</h2>${ids.map(i=>`<button class="it" data-a="picked" data-id="${esc(i)}">${dot(ex(i),lastOf(i)?best(lastOf(i).sets).w:null)}<span class="sp"><b>${esc(ex(i).name)}</b><span class="m">${plural(logs(S.sessions,i).length,'session')}</span></span></button>`).join('')}`)},
  picked(d){ui.pick=d.id;ui.metric=null;closeSheet();render()},
  delSession(d){const s=S.sessions.find(x=>x.id===d.id);removable(S.sessions,s,'Session deleted');back()},
  newRoutine(){const r={id:uid(),name:'New routine',on:false,items:[]};S.routines.push(r);save();go({t:'routine',id:r.id})},
  rot(){const r=routine();r.on=!r.on;save();render()},
  dupRoutine(){const r=structuredClone(routine());r.id=uid();r.name+=' copy';r.on=false;S.routines.push(r);save();top().id=r.id;render();scrollTo(0,0);toast('Routine duplicated')},
  delRoutine(){removable(S.routines,routine(),'Routine deleted');back()},
  addItem(){picker('Add exercise','addItemTo')},
  addItemTo(d){const r=routine();r.items.push({...defaultT(d.id),sets:3});save();closeSheet();render();toast(`${ex(d.id).name} added`)},
  delItem(d){const r=routine();removable(r.items,r.items[d.k],'Exercise removed');render()},
  item(d){
    const it=routine().items[d.k],e=ex(it.ex);
    sheet(()=>`<h2>${esc(e.name)}</h2>${stepper('Sets','sets',it.sets,1)}${stepper(`Lowest reps${e.side?' per side':''}`,'min',it.min,1)}${stepper(`Highest reps${e.side?' per side':''}`,'max',it.max,1)}${stepper('Rest, in seconds','rest',it.rest,1)}<label class="field" style="margin:0 0 20px">Note<input id="inote" data-p="note" value="${esc(it.note)}" autocomplete="off"></label><button class="cta" data-a="saveItem">Save</button>`);
    pend={sets:it.sets,min:it.min,max:it.max,rest:it.rest,note:it.note,it};
  },
  saveItem(){const{it,sets,min,max,rest,note}=pend;Object.assign(it,{sets:Math.min(20,Math.max(1,Math.round(sets)||1)),min:Math.max(1,Math.round(Math.min(min,max))||1),max:Math.max(1,Math.round(Math.max(min,max))||1),rest:Math.max(0,Math.round(rest)||0),note});save();closeSheet();render()},
  eq(d){ui.eq=d.k;document.querySelectorAll('[data-a=eq]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===d.k));lists()},
  play(d,el){if(!navigator.onLine)return toast('Videos need an internet connection.');const v=document.createElement('div');v.className='vid';v.innerHTML=`<iframe src="${embed(d.v)}" title="Technique video" ${FRAME}></iframe>`;el.replaceWith(v)},
  newEx(){draft={isNew:true,id:uid(),name:'',eq:'kb',muscles:[],side:false,url:'',cues:''};go({t:'editEx'})},
  editEx(d){const e=ex(d.id);draft={...e,muscles:[...e.muscles],url:e.video?`https://youtu.be/${e.video}`:'',cues:e.cues.join('\n')};go({t:'editEx'})},
  dEq(d){draft.eq=d.k;keep()},dMus(d){const m=draft.muscles,i=m.indexOf(d.k);i<0?m.push(d.k):m.splice(i,1);keep()},dSide(d){draft.side=!!d.k;keep()},
  saveEx(){
    const d=draft,url=d.url.trim(),m=url.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})(?![\w-])/),video=m?m[1]:'';
    if(!d.name.trim())return toast('Give the exercise a name.');
    if(url&&!video)return toast('That does not look like a YouTube link.');
    S.custom[d.id]={id:d.id,name:d.name.trim(),eq:d.eq,muscles:d.muscles,side:d.side,video,channel:video&&video===d.video?d.channel:'',cues:d.cues.split('\n').map(s=>s.trim()).filter(Boolean)};save();back();toast('Exercise saved');
  },
  delEx(){const id=draft.id;if(S.routines.some(r=>r.items.some(i=>i.ex===id)))return toast('Remove it from your routines first.');S.hidden.push(id);save();stack.splice(-2,1);scrolls.splice(-1,1);back();toast('Exercise removed. Its history stays.',()=>{S.hidden=S.hidden.filter(x=>x!==id);save();render()})},
  own(d){const b=+d.k,i=S.bells.indexOf(b);if(i<0)S.bells.push(b);else if(S.bells.length>1)S.bells.splice(i,1);else return toast('Keep at least one bell.');S.bells.sort((a,b)=>a-b);save();keep()},
  setN(d){S[d.k]=+d.v;save();keep()},
  adaptT(){if(adapt())S.adaptOff=true;else{S.adaptOff=false;if(weekNo(S.start,Date.now())>2)S.start=Date.now()}save();keep()},
  hingeT(){S.hinge=!S.hinge;save();keep()},soundT(){S.sound=!S.sound;save();audio();if(S.sound)beep();keep()},
  async export(){
    const d=new Date(),name=`kettlebell-log-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`,f=new File([JSON.stringify({...S,cur:null})],name,{type:'application/json'});
    try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}S.backup=Date.now();save();render()}
    catch(e){if(e.name!=='AbortError')toast('The backup could not be saved.')}
  },
  import(){$('#file').click()},
  erase(){ask('Erase everything?','This deletes your routines, exercises and full history from this phone. It cannot be undone.','Erase everything',()=>{S=fresh();save();back();toast('Everything was erased.')})}
};
const keep=()=>{const y=scrollY;render();scrollTo(0,y)};
const lists=()=>{if($('#plist'))$('#plist').innerHTML=libList(pickA);else if($('#list'))$('#list').innerHTML=libList()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset,b)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&sheetFn)closeSheet();
  if(e.target.matches?.('.grab')&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();const l=routine().items,k=+e.target.closest('.it').dataset.k,n=k+(e.key==='ArrowUp'?-1:1);if(n<0||n>=l.length)return;[l[k],l[n]]=[l[n],l[k]];save();keep();document.querySelectorAll('.grab')[n].focus()}
});
document.addEventListener('input',e=>{
  const t=e.target,d=t.dataset;
  if(t.id==='q'||t.id==='pq'){ui.q=t.value;lists()}
  else if(d.d)draft[d.d]=t.value;
  else if(d.p&&pend)pend[d.p]=d.p==='note'?t.value:t.value.trim()===''?(d.p==='w'?null:0):Math.max(0,num(t.value.replace(',','.'),pend[d.p]));
  else if(d.note){S.sessions.find(s=>s.id===d.note).note=t.value;save()}
  else if(d.enote){S.cur.entries[d.enote].note=t.value;save()}
  else if(d.onote){S.sessions.find(s=>s.id===d.id).entries[d.onote].note=t.value;save()}
  else if(d.rname){S.routines.find(r=>r.id===d.rname).name=t.value;save();$('h1').textContent=t.value||'Untitled'}
});
document.addEventListener('focusin',e=>{if(e.target.matches('.big input'))e.target.select()});
document.addEventListener('change',async e=>{
  if(e.target.id!=='file'||!e.target.files[0])return;
  try{const n=clean(JSON.parse(await e.target.files[0].text()));ask('Replace your data?',`The backup has ${plural(n.sessions.length,'session')} and ${plural(n.routines.length,'routine')}. It replaces what is on this phone.`,'Import backup',()=>{S=n;S.cur=null;brokenData=false;save();render();toast('Backup imported.')})}
  catch{toast('That file is not a valid backup.')}
  e.target.value='';
});
// Drag to reorder exercises in a routine.
document.addEventListener('pointerdown',e=>{
  const g=e.target.closest('.grab');if(!g)return;
  const row=g.closest('.it'),box=row.parentNode;let y=e.clientY;g.setPointerCapture(e.pointerId);row.classList.add('drag');
  const move=m=>{
    let dy=m.clientY-y;const p=row.previousElementSibling,n=row.nextElementSibling;
    if(p&&dy<-p.offsetHeight/2){y-=p.offsetHeight;box.insertBefore(p,row.nextSibling)}
    else if(n&&dy>n.offsetHeight/2){y+=n.offsetHeight;box.insertBefore(n,row)}
    row.style.transform=`translateY(${m.clientY-y}px)`;
  };
  const end=()=>{g.removeEventListener('pointermove',move);const r=routine(),l=[...box.children].map(x=>r.items[x.dataset.k]);r.items=l;save();keep()};
  g.addEventListener('pointermove',move);g.addEventListener('pointerup',end,{once:true});g.addEventListener('pointercancel',end,{once:true});
});
addEventListener('storage',e=>{if(e.key===KEY){try{S=load();closeSheet();render()}catch{}}});
if('serviceWorker'in navigator&&location.protocol!=='file:'){
  // Load a new release at once, unless the person is in the middle of something.
  if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!stack.length&&!sheetFn)location.reload()});
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}
render();
}
