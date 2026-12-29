'use strict';
{ // Block scope: names such as `top` already exist on window.
/* ---------- State ---------- */
const KEY='kettlebell-log-v1';
const fresh=()=>({v:1,custom:{},hidden:[],routines:structuredClone(ROUTINES),sessions:[],cur:null,bells:[12],start:null,adaptOff:false,hinge:false,step:2.5,goal:3,sound:true,backup:null,memories:{},programs:[]});
const num=(x,d=0)=>Number.isFinite(+x)&&x!==null&&x!==''?+x:d;
const specOf=p=>({...(['w','f','d'].includes(p?.t)?{t:p.t}:p?.rir==null?{}:{rir:num(p.rir)}),...(p?.t==='d'&&p.drops?{drops:num(p.drops,2)}:{})});
const target=t=>tidy({sets:num(t?.sets,1),min:num(t?.min,1),max:num(t?.max,1),rest:num(t?.rest,120),note:String(t?.note??''),...(t?.kg==null?{}:{kg:num(t.kg)}),...(t?.rir==null?{}:{rir:num(t.rir)}),...(t?.easy?{easy:true}:{}),...(t?.warm?{warm:true}:{}),...(Array.isArray(t?.plan)&&t.plan.length?{plan:t.plan.map(specOf)}:{})});
const weightOf=w=>w==null?null:num(w);
const setOf=s=>({w:weightOf(s.w),r:num(s.r),d:!!s.d,...(['w','f','d'].includes(s.t)?{t:s.t}:{}),...(s.aim==null?{}:{aim:num(s.aim)}),...(s.rir==null?{}:{rir:num(s.rir)}),...(Array.isArray(s.drops)&&s.drops.length?{drops:s.drops.map(x=>({w:weightOf(x.w),r:num(x.r)}))}:{})});
// Exercises that were merged point to the one that stayed, unless the person edited the old one.
let ownEx={};
const exId=id=>{id=String(id);return ownEx[id]?id:ALIAS[id]||id};
const entryOf=e=>({ex:exId(e.ex),target:target(e.target),kind:String(e.kind??''),from:num(e.from),buy:e.buy?num(e.buy):null,note:String(e.note??''),sets:(e.sets||[]).map(setOf)});
const sessionOf=s=>({id:String(s.id),rid:String(s.rid),name:String(s.name),t0:num(s.t0),t1:num(s.t1),note:String(s.note??''),...(s.day?{day:String(s.day)}:{}),entries:(s.entries||[]).map(entryOf)});
const routineOf=(r,swings=false)=>({id:String(r.id),name:String(r.name),on:!!r.on,items:(r.items||[]).map(i=>{i=settle(i,swings);return{ex:exId(i.ex),...target(i)}})});
const programOf=p=>({id:String(p.id),name:String(p.name),about:String(p.about??''),on:!!p.on,at:num(p.at),skip:(p.skip||[]).map(String),weeks:(p.weeks||[]).map(w=>({focus:String(w.focus??''),easy:!!w.easy,days:(w.days||[]).map(d=>({id:String(d.id),name:String(d.name),items:(d.items||[]).map(i=>({ex:exId(i.ex),...target(i)}))}))}))});
const customOf=(k,e)=>({id:k,name:String(e.name),eq:EQ[e.eq]?e.eq:'body',u:['s','m'].includes(e.u)?e.u:'',muscles:(e.muscles||[]).filter(m=>MUSCLES.includes(m)),side:!!e.side,video:/^[\w-]{11}$/.test(e.video)?e.video:'',channel:String(e.channel??''),cues:(e.cues||[]).map(String),...(e.warm?{warm:true}:{}),...(f=>f.length?{fine:f}:{})((e.fine||[]).filter(m=>GROUP[m]))});
const bellsOf=b=>{const L=[...new Set((Array.isArray(b)?b:[12]).map(Number).filter(b=>b>0))].sort((a,b)=>a-b);return L.length?L:[12]};
function clean(o){ // Accepts saved data or an imported file and returns a safe state.
  if(!o||typeof o!=='object'||!Array.isArray(o.sessions)||!Array.isArray(o.routines))throw Error('bad file');
  ownEx=o.custom||{};
  const S={...fresh(),...o};
  S.sessions=o.sessions.map(sessionOf);
  S.routines=o.routines.map(r=>routineOf(r,o.hinge));
  S.programs=(Array.isArray(o.programs)?o.programs:[]).map(programOf);
  S.cur=o.cur?{...sessionOf(o.cur),i:num(o.cur.i),rest:o.cur.rest?{end:num(o.cur.rest.end)}:null}:null;
  S.bells=bellsOf(o.bells);
  S.custom=Object.fromEntries(Object.entries(o.custom||{}).map(([k,e])=>[k,customOf(k,e)]));
  S.memories=Object.fromEntries(Object.entries(o.memories||{}).map(([k,m])=>[k,{text:String(m.text),at:num(m.at)}]));
  S.hidden=[...new Set((Array.isArray(o.hidden)?o.hidden:[]).map(exId))];
  S.step=num(o.step,2.5);S.goal=num(o.goal,3);S.start=o.start?num(o.start):null;S.backup=o.backup?num(o.backup):null;
  return S;
}
const EQ={kb:'Kettlebell',db:'Dumbbell',bar:'Barbell',cable:'Cable',mach:'Machine',body:'Bodyweight',band:'Band',other:'Other weight',cardio:'Cardio',stretch:'Stretch'};
// Specific muscles and the group each one counts toward in Progress.
const GROUP={Chest:'Chest',Lats:'Back','Upper back':'Back','Lower back':'Back',Traps:'Back',Shoulders:'Shoulders',Biceps:'Arms',Triceps:'Arms',Forearms:'Arms',Abs:'Core',Quads:'Legs',Hamstrings:'Legs',Glutes:'Glutes',Adductors:'Legs',Calves:'Legs',Neck:'Shoulders'};
const MUSCLES=['Legs','Glutes','Back','Chest','Shoulders','Arms','Core'];
const load=()=>{const t=localStorage.getItem(KEY);return t?clean(JSON.parse(t)):fresh()};
let S,brokenData=false;
try{S=load()}catch{S=fresh();brokenData=true;try{localStorage.setItem(KEY+'-broken',localStorage.getItem(KEY)||'')}catch{}}
const store=()=>{LIB=null;try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch{toast('Could not save. Your phone storage may be full.')}};
const save=()=>{store();syncSoon()};

/* ---------- Helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const kg=n=>String(+(+n).toFixed(2));
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const date=t=>new Date(t).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const count=(n,w)=>`<div><b data-count="${n}">${n}</b><span class="m">${w}${n===1?'':'s'}</span></div>`;
// Each library line is: name|equipment|muscles|flags|video|channel. Flags: p popular, l per side, s seconds, m minutes.
const FINES=Object.keys(GROUP),groups=f=>[...new Set(f.map(m=>GROUP[m]))];
const ALL=[...EXERCISES.map(e=>({...e,u:'',fine:FINE[e.id].split(','),pop:true,warm:WARM.has(e.id)})),...LIBRARY.split('\n').map(line=>{
  const[name,eq,m,f,video,ch]=line.split('|'),fine=[...m].map(c=>FINES[parseInt(c,16)]);
  const id='x-'+name.toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return{id,warm:WARM.has(id),name,eq,fine,muscles:groups(fine),side:f.includes('l'),u:f.includes('s')?'s':f.includes('m')?'m':'',pop:f.includes('p'),video,channel:CHANNELS[ch]||'',cues:[]};
})];
const base=Object.fromEntries(ALL.map(e=>[e.id,e]));
const ex=id=>S.custom[id]||base[id]||{id,name:'Deleted exercise',eq:'body',u:'',muscles:[],side:false,video:'',channel:'',cues:[]};
let LIB=null; // Sorted once, then again only after something is saved.
const byName=new Intl.Collator('en').compare;
const library=()=>{if(LIB)return LIB;const h=new Set(S.hidden);return LIB=[...ALL.filter(e=>!S.custom[e.id]),...Object.values(S.custom).map(e=>({...e,pop:base[e.id]?.pop}))].filter(e=>!h.has(e.id)).sort((a,b)=>byName(a.name,b.name))};
const unit=e=>({s:' s',m:' min'})[e.u]||'';
const word=e=>({s:'seconds',m:'minutes'})[e.u]||'reps';
const Word=e=>({s:'Seconds',m:'Minutes'})[e.u]||'Reps';
const inc=e=>e.u==='s'?5:1;
const COLORS=[[6,'#77777a','#fff'],[8,'#ef8db3','#171718'],[12,'#1f5eff','#fff'],[16,'#ffc21a','#171718'],[20,'#7a48d8','#fff'],[24,'#187f47','#fff'],[28,'#f5762a','#171718'],[32,'#d22c2c','#fff']];
const color=w=>{const c=COLORS.find(c=>w<=c[0]);return c?[c[1],c[2]]:['#4a4a4e','#fff']};
const cvar=w=>{const[c,o]=color(w);return`--c:${c};--o:${o}`};
const range=t=>t.min===t.max?`${t.max}`:`${t.min}–${t.max}`;
const dose=(t,e)=>{const w=t.warm?0:specs(t).filter(p=>p.t==='w').length;return`${t.sets-w} × ${range(t)}${unit(e)}${e.side?' per side':''}${w?`, plus ${plural(w,'warm-up')}`:''}`};
// Each set has a letter or its number: W warm-up, F to failure, D drop set.
const KIND={w:['W','Warm-up'],f:['F','To failure'],d:['D','Drop set']};
const marks=E=>{let n=0;return E.sets.map(s=>{const t=warmSet(E,s)?'w':s.t||'';return[t,t?KIND[t][0]:++n]})};
const setName=(E,j)=>{const[t,m]=marks(E)[j];return t?t==='w'?'Warm-up set':KIND[t][1]+(t==='f'?' set':''):`Set ${m}`}; // The same number the row shows.
const rv=v=>v>=4?'4+':v;
const planOf=s=>({...(s.t?{t:s.t}:s.aim!=null?{rir:s.aim}:{}),...(s.t==='d'?{drops:s.drops?.length||2}:{})});
// How hard to push, set by set. One label when they are all alike.
const effort=(t,e)=>{if(t.warm)return'';const L=specs(t).filter(p=>p.t!=='w').map(p=>p.t?KIND[p.t][1]:e.u||p.rir==null?'':p.rir?`${p.rir} RIR`:'To failure');return new Set(L).size<2?L[0]||'':L.map(x=>x||'Normal').join(', ')};
const setText=(s,e)=>loaded(e.eq)?`${kg(s.w)} kg × ${s.r}${unit(e)}`:`${s.r}${unit(e)||' reps'}`;
const sorted=()=>[...S.sessions].sort((a,b)=>b.t0-a.t0);
const setsIn=s=>{const w=work(s),n=w.reduce((a,e)=>a+e.sets.length,0);return n||!s.entries.length||w.length?plural(n,'set'):'warm-up only'};
const TAG='<span class="tag">Warm-up</span>',tag=w=>w?TAG:'';
const thisWeek=()=>{const w=weekStart(Date.now());return S.sessions.filter(s=>s.t0>=w)};
const I={
  today:'<rect x="4" y="5.5" width="16" height="15" rx="3.5"/><path d="M4 10.500h16M8.500 3v4M15.500 3v4"/><circle cx="12" cy="15.500" r="1.600" fill="currentColor"/>',routines:'<path d="M4 6h16M4 12h16M4 18h10"/>',progress:'<path d="M5 20v-6M12 20V9M19 20V4"/>',library:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
  check:'<path d="M5 13l4.5 4.5L19 7"/>',back:'<path d="M15 5l-7 7 7 7"/>',down:'<path d="M5 9l7 7 7-7"/>',gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',go:'<path d="M9 5l7 7-7 7"/>',grab:'<path d="M4 9h16M4 15h16"/>'};
const svg=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
// One arc per day of the program's week, filled as it goes.
const ring=(n,goal,cls='')=>{const C=2*Math.PI*46,g=goal>1?11:0,L=C/goal-g;return`<svg class="ring ${cls}" viewBox="0 0 100 100" aria-hidden="true">${Array.from({length:goal},(_,i)=>`<g transform="rotate(${-90+i*360/goal+g/2/C*360} 50 50)"><circle cx="50" cy="50" r="46" stroke-dasharray="${L} ${C}"/><circle class="f ${i<n?'on':''}" cx="50" cy="50" r="46" stroke-dasharray="${L} ${C}" style="--l:${L};--i:${i}"/></g>`).join('')}</svg>`};
// Equipment symbols, one per kind. The kettlebell takes its weight color.
const eqSvg=(s,w=2.6)=>`<svg class="eq" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
const SYM={
  bar:eqSvg('<path d="M1.5 22h41"/><path d="M9 11v22M35 11v22" stroke-width="5"/><path d="M15 15.5v13M29 15.5v13" stroke-width="4"/>'),
  db:eqSvg('<path d="M15 22h14" stroke-width="4"/><path d="M12.5 13v18M31.5 13v18" stroke-width="5.4"/><path d="M5.5 17v10M38.5 17v10" stroke-width="4.4"/>'),
  mach:eqSvg('<path d="M5 40V5h13v35M3 40h38"/><path d="M9 20h5M9 25h5M9 30h5M9 35h5" stroke-width="3"/><path d="M18 9h10v7"/><path d="M36 14l-2 15H23M28 29v11" stroke-width="4"/>'),
  band:eqSvg('<path d="M9 14c0 30 26 30 26 0"/><path d="M4 7h10l-5 7zM30 7h10l-5 7z" stroke-width="3"/>'),
  other:eqSvg('<circle cx="22" cy="22" r="17" stroke-width="3"/><circle cx="22" cy="22" r="4.500" stroke-width="3"/><path d="M22 10.500a11.500 11.500 0 0 1 11.500 11.500M22 33.500A11.500 11.500 0 0 1 10.500 22"/>'),
  ball:eqSvg('<circle cx="22" cy="22" r="16"/><path d="M7 17c9 5 21 5 30 0M7 27c9-5 21-5 30 0M22 6v32"/>'),
  cardio:eqSvg('<path d="M22 38C8 28 4 21 6 14c2.500-7 12-8 16 0 4-8 13.500-7 16 0 2 7-2 14-16 24z"/><path d="M6.500 22H16l3-6 5 11 3-5h10.500"/>'),
  stretch:eqSvg('<circle cx="29" cy="8.500" r="4.300" fill="currentColor" stroke="none"/><path d="M12 34V21c0-4 5-6 9-3l9 8" stroke-width="5"/><path d="M12 35h27" stroke-width="5"/><path d="M27 17l10 9" stroke-width="3.400"/>')};
const CABLE='<svg class="eq" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 41h38M6 41V4h28M19 41V4"/><path d="M10 23h5M10 27.5h5M10 32h5M10 36.5h5" stroke-width="3.2"/><circle cx="33" cy="8" r="3.6" fill="var(--bg)"/><path d="M33 12v11l-6 8h12l-6-8"/></svg>';
const BODY='<svg class="eq" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="36.5" cy="13" r="4.3" fill="currentColor" stroke="none"/><path d="M30 19.5L17 26 5 33.5" stroke-width="5.4"/><path d="M29.5 20.5l3 7-1.5 7.5" stroke-width="3.6"/><path d="M3 38.5h38" stroke-width="2.4"/></svg>';
const dot=(e,w)=>{
  if(e.eq!=='kb')return`<span class="eqw" role="img" aria-label="${EQ[e.eq]}">${e.eq==='other'&&/ball/i.test(e.name)?SYM.ball:{cable:CABLE,body:BODY,...SYM}[e.eq]}</span>`;
  const k=w??S.bells[0];
  return`<span class="eqw" role="img" aria-label="Kettlebell, ${kg(k)} kg"><svg class="eq" viewBox="0 0 44 44" style="${cvar(k)}"><path d="M14 20C8 8 12 3.5 22 3.5S36 8 30 20" fill="none" stroke="var(--c)" stroke-width="5"/><path d="M22 12.5a15 15 0 0 0-10.5 25.7q1.6 3.3 5 3.3h11q3.4 0 5-3.3A15 15 0 0 0 22 12.5z" fill="var(--c)"/><text x="22" y="32.6" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--o)">${kg(k)}</text></svg></span>`;
};
// The list shows the body with the working muscles in color. One picture per set of muscles, drawn once.
const PART={Legs:['Quads','Hamstrings'],Glutes:['Glutes'],Back:['Lats','Upper back'],Chest:['Chest'],Shoulders:['Shoulders'],Arms:['Biceps','Forearms'],Core:['Abs']};
const BEHIND=[1,2,3,4,7,11,12,14],AT={15:0,14:650,10:440,11:440,12:380,13:440,9:200,3:220,8:270,1:150,4:60},MAPS=new Map();
const muscleMap=f=>{
  const on=f.map(m=>FINES.indexOf(m)).filter(i=>i>=0),key=on.join();if(MAPS.has(key))return MAPS.get(key);
  const lead=on[0]??9,v=BODYMAP[BEHIND.includes(lead)?1:0],both=(d,c)=>d?`<path fill="${c}" d="${d}"/><path fill="${c}" transform="translate(400.3 0) scale(-1 1)" d="${d}"/>`:'';
  const draw=`<svg xmlns="http://www.w3.org/2000/svg" width="156" height="100" viewBox="-20 ${AT[lead]??90} 440 282"><path fill="#8c8f98" fill-opacity=".3" d="${v.outline}"/>${both(v.rest,'#8c8f98')}${v.m.map((d,i)=>both(d,on[0]===i?'#e5432d':on.includes(i)?'#f0907c':'#8c8f98')).join('')}</svg>`;
  const url=URL.createObjectURL(new Blob([draw],{type:'image/svg+xml'}));MAPS.set(key,url);return url;
};
// Front and back, with today's main muscles in full color and the ones that help in a lighter one.
const bodyArt=ids=>{
  const F=ids.map(id=>{const e=ex(id);return e.fine||base[id]?.fine||e.muscles.flatMap(m=>PART[m]||[])}),main=new Set(F.map(f=>f[0]).filter(Boolean)),help=new Set(F.flat()),key='art'+[...main]+'|'+[...help];
  if(!MAPS.has(key)){
    // One whole silhouette with the muscles on top. Opacity on the group keeps it even where shapes meet, in light and dark.
    const both=d=>d?`<path d="${d}"/><path transform="translate(400.3 0) scale(-1 1)" d="${d}"/>`:'',
      set=(c,o,L)=>`<g fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round" opacity="${o}">${L.map(both).join('')}</g>`,
      one=(v,x)=>{const pick=t=>v.m.filter((_,i)=>(main.has(FINES[i])?2:help.has(FINES[i])?1:0)===t);return`<g transform="translate(${x} 0)">${set('#8c8f98',.34,[v.outline])}${set('#8c8f98',.26,pick(0))}${set('#2f6bff',.5,pick(1))}${set('#2f6bff',1,pick(2))}</g>`};
    MAPS.set(key,URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 18 830 980">${one(BODYMAP[0],0)}${one(BODYMAP[1],430)}</svg>`],{type:'image/svg+xml'})));
  }
  return`<span class="fig" role="img" aria-label="${main.size?`Main muscles: ${[...main].join(', ')}`:'Body, front and back'}" style="background-image:url(${MAPS.get(key)})"></span>`;
};
const mapThumb=e=>`<span class="th map" style="background-image:url(${muscleMap(e.fine||base[e.id]?.fine||e.muscles.flatMap(m=>PART[m]||[]))})"><i>${dot(e)}</i></span>`;
const extra=(t,e)=>[effort(t,e),t.note].filter(Boolean).join('. ');
const program=()=>currentProgram(S.programs);
const lastOf=(id,warm)=>logs(S.sessions,id,!!warm).at(-1);
const notesOf=id=>sorted().flatMap(s=>s.entries.filter(e=>e.ex===id&&e.note?.trim()).map(e=>({t:s.t0,note:e.note.trim()})));
const hint=t=>fillSets(ex(t.ex),t,S.sessions,S.bells,S.step);
// The same set of the last time: the first warm-up with the first warm-up, the first drop set with the first drop set.
const before=(E,j)=>{const s=E.sets[j],w=warmSet(E,s),same=x=>w?warmSet(E,x):!warmSet(E,x)&&(x.t==='d')===(s.t==='d');return lastOf(E.ex,w)?.sets.filter(x=>w||(x.t==='d')===(s.t==='d'))[E.sets.slice(0,j).filter(same).length]};

/* ---------- Navigation ---------- */
const PAGE=40;
let tab='today',stack=[],scrolls=[],ui={q:'',eq:'all',mus:'all',n:PAGE,metric:null,level:'kg',all:false},draft=null;
const top=()=>stack.at(-1);
function go(v){turn(v.t==='live'?'up':'push',()=>{scrolls.push(scrollY);stack.push(v);window.history.pushState({n:stack.length},'');render();scrollTo(0,0)})}
const back=()=>window.history.back();
// iPhone animates its own swipe from the edge, so a second animation would play twice.
let edge=0,quiet=false;
document.addEventListener('touchstart',e=>{const x=e.touches[0].clientX;if(x<30||x>innerWidth-30)edge=Date.now()},{passive:true});
addEventListener('popstate',e=>{
  closeSheet();if(!stack.length)return;
  const own=quiet||e.hasUAVisualTransition||Date.now()-edge<1500;quiet=false;edge=0;
  turn(own?'':top().t==='live'?'down':'pop',()=>{stack.pop();render();scrollTo(0,scrolls.pop()||0)});
});
const bar=(title,left='',right='')=>`<header class="nav"><span>${left}</span><b class="nt" aria-hidden="true">${title}</b><span class="acts">${right}</span></header>`;
const head=(title,right='')=>bar(title,`<button class="ic glass" data-a="back" aria-label="Back">${svg('back')}</button>`,right)+`<h1>${title}</h1>`;
const list=(rows,cls='')=>rows?`<div class="list ${cls}">${rows}</div>`:'';
// A segmented control: the thumb slides to the chosen option.
const seg=(a,on,L)=>`<div class="seg" role="group"><i style="width:calc((100% - 4px)/${L.length});transform:translateX(${Math.max(0,L.findIndex(x=>x[0]===on))*100}%)"></i>${L.map(([k,n])=>`<button data-a="${a}" data-k="${k}" aria-pressed="${k===on}">${n}</button>`).join('')}</div>`;
const toggle=(label,a,on)=>`<div class="step"><span class="sp">${label}</span><button class="tog" role="switch" data-a="${a}" aria-checked="${!!on}" aria-label="${label}"><i></i></button></div>`;

const TABS=[['today','Today'],['routines','Plan'],['progress','Progress'],['library','Exercises']];
let shown='',lip=1e9;
function render(){
  const v=top(),live=v?.t==='live',el=$('#app');
  // The same screen is updated in place. A different one is drawn from scratch.
  const id=v?[v.t,v.id||'',live?S.cur?.i:''].join():tab,html=v?V[v.t](v):V[tab]();
  if(id===shown)morph(el,html);else el.innerHTML=html;shown=id;
  document.body.classList.toggle('deep',!!v);
  morph($('#tabs'),`<i style="transform:translateX(${TABS.findIndex(t=>t[0]===tab)*100}%)"></i>`+TABS.map(([k,n])=>`<button data-a="tab" data-k="${k}" ${tab===k?'aria-current="page"':''}>${svg(k)}<span>${n}</span></button>`).join(''));
  const h=$('h1',el);lip=h?h.offsetTop+h.offsetHeight-54:1e9;edgeBar();
  $('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor;
  syncPlayer();watchMore();
  askLeft();tick();
}
// The small title appears in the bar once the large one has scrolled under it.
const edgeBar=()=>{const c=$('#app').classList,y=scrollY;c.toggle('moved',y>4);c.toggle('past',y>lip)};
addEventListener('scroll',edgeBar,{passive:true});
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

const minutes=P=>Math.max(5,Math.round(P.reduce((a,t)=>a+t.sets*((ex(t.ex).u==='m'?t.max*60:45)+t.rest),0)/300)*5);
// Only a program sets how many days a week has. Without one, the ring just counts sessions since Monday.
const weekRing=st=>{if(st){const{done:n,days:{length:goal}}=st.week;return{n,goal,text:`<b class="n">${n} of ${goal}</b> ${goal===1?'day':'days'} of week ${st.week.n}`}}
  const n=thisWeek().length;return{n,goal:Math.max(n,1),text:`<b class="n">${n}</b> ${n===1?'session':'sessions'} this week`}};
const planRow=t=>{const e=ex(t.ex),s=hint(t),x=extra(t,e);return`<button class="it" data-a="exercise" data-id="${esc(t.ex)}">${dot(e,s.w)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${tag(t.warm)}${dose(t,e)}${loaded(e.eq)&&(e.eq!=='kb'||t.kg!=null)&&s.w!==null?`, ${kg(s.w)} kg`:''}${x?`. ${esc(x)}`:''}</span></span>${svg('go')}</button>`};
const itemList=r=>`<h3>Exercises</h3><div id="items" class="list">${r.items.map((i,k)=>{const e=ex(i.ex);return`<div class="swipe" data-row data-k="${k}" data-swipe="delItem"><div class="under">Remove</div><div class="it over"><button class="grab" aria-label="Move ${esc(e.name)}. Use the arrow keys.">${svg('grab')}</button>${dot(e)}<button class="hit" data-a="item" data-k="${k}"><b>${esc(e.name)}</b><span class="m">${tag(i.warm)}${dose(i,e)}${i.rest?`, ${i.rest} s rest`:''}${(x=>x?`. ${x}`:'')(effort(i,e))}</span></button><button class="ic" data-a="delItem" data-k="${k}" aria-label="Remove ${esc(e.name)}">${svg('minus')}</button></div></div>`}).join('')}</div>`;
const meter=st=>`<span class="meter" aria-hidden="true">${st.weeks.map(w=>`<i><b style="transform:scaleX(${w.days.length?w.done/w.days.length:0})"></b></i>`).join('')}</span>`;
const progRow=(p,st)=>`<button class="it" data-a="program" data-id="${esc(p.id)}"><span class="sp"><b>${esc(p.name)}</b><span class="m">${st.over?`Finished, ${plural(st.trained,'workout')}`:`${st.done} of ${plural(st.total,'day')} done${st.week?.focus?`. This week: ${esc(st.week.focus)}`:''}`}</span>${meter(st)}</span>${svg('go')}</button>`;

/* ---------- Progress by levels ---------- */
const BLUE='--c:var(--acc);--o:var(--on)',WD=['M','T','W','T','F','S','S'].map(d=>`<span class="m">${d}</span>`).join('');
const big=n=>Math.round(n).toLocaleString('en-US'),tiny=v=>v>=1e4?Math.round(v/1000)+'k':v>=1000?(v/1000).toFixed(1)+'k':String(Math.round(v));
const daysIn=W=>W.reduce((a,w)=>a+w.days.filter(Boolean).length,0);
// The program in use, or the last one with a trained day.
const progressProgram=()=>program()||S.programs.filter(p=>programState(p,S.sessions).trained).sort((a,b)=>b.at-a.at)[0]||null;
const placeOf=s=>s.day?dayAtOf(S.programs.find(p=>p.id===s.rid),s.day):null,easyDay=s=>!!placeOf(s)?.easy;
const calRows=W=>`<span class="cal sm" role="img" aria-label="Days trained each week: ${W.map(w=>daysIn([w])).join(', ')}">${WD}${W.map(w=>w.days.map(d=>`<i class="${d?'f':''}"></i>`).join('')).join('')}</span>`;
// How a session went against the last one that is fair to compare with.
const versus=s=>{
  if(easyDay(s))return'Easier week, so it is meant to be lighter';
  const c=comparable(S.programs,S.sessions,s);if(!c)return'';
  const a=sessionStats(c.s,ex),b=sessionStats(s,ex),k=a.kg&&b.kg?'kg':'sets';if(!a[k])return'';
  const p=Math.round((b[k]/a[k]-1)*100),than=c.at?`day ${c.at.day} of week ${c.at.week}`:'last time';
  return p?`<span class="${p>0?'good':''}">${p>0?'+':'−'}${Math.abs(p)}%${k==='sets'?' sets':''}</span> vs. ${than}`:`Same as ${than}`;
};
const spark=L=>{const k=L.some(s=>sessionStats(s,ex).kg)?'kg':'sets',P=L.map(s=>sessionStats(s,ex)[k]),most=Math.max(...P,1);return`<span class="spark" role="img" aria-label="${k==='kg'?'Kg lifted':'Sets'} in the last ${L.length} sessions: ${P.map(big).join(', ')}">${P.map((v,i)=>`<i class="${easyDay(L[i])?'ez':''}" style="height:${Math.max(6,v/most*100)}%"></i>`).join('')}</span>`};
const fromTo=c=>{const e=ex(c.id);return`${setText(c.first,e)} → ${setText(c.now,e)}`};
const delta=c=>{const e=ex(c.id),d=c.dw||c.dr;return c.dir===null?'':c.dir===0?'<span class="m dl">Same</span>':`<span class="dl n ${c.dir>0?'good':'m'}">${d>0?'+':'−'}${c.dw?`${kg(Math.abs(d))} kg`:`${Math.abs(d)}${unit(e)||(Math.abs(d)===1?' rep':' reps')}`}</span>`};
const changeRow=c=>{const e=ex(c.id);return`<button class="it" data-a="exercise" data-id="${esc(c.id)}">${dot(e,c.now.w)}<span class="sp"><b>${esc(e.name)}</b><span class="m n">${c.dir===null?`Starts at ${setText(c.now,e)}`:fromTo(c)}</span></span>${delta(c)||svg('go')}</button>`};
const muscleDays=W=>{
  const has=(L,m)=>L.some(id=>ex(id).muscles.includes(m)),did=d=>work(d.session).filter(e=>e.sets.length).map(e=>e.ex),plan=d=>d.items.filter(i=>!i.warm).map(i=>i.ex);
  return MUSCLES.map(m=>{const n=W.days.filter(d=>d.session&&has(did(d),m)).length,all=n+W.days.filter(d=>!d.session&&!d.skipped&&has(plan(d),m)).length;
    return`<div class="mus"><span>${m}</span><div>${Array.from({length:Math.max(all,1)},(_,k)=>`<i class="${k<n?'f':''}"></i>`).join('')}</div><span class="m n">${all?`${n} of ${all}`:'Not planned'}</span></div>`}).join('');
};

/* ---------- Views ---------- */
const V={
today(){
  const p=program(),st=p&&programState(p,S.sessions),day=st?.day,r=day?null:nextRoutine(S.routines,S.sessions),wk=weekRing(st?.week?st:null);
  const name=S.cur?S.cur.name:day?day.name:r?r.name:'No routine',P=S.cur?[]:day?dayPlan(st.week,day):r?r.items:[];
  const go_=S.cur?'data-a="resume"':day&&!day.items.length?`data-a="day" data-id="${esc(p.id)}/${esc(day.id)}"`:day?`data-a="startDay" data-id="${esc(p.id)}" data-day="${esc(day.id)}"`:r?`data-a="start" data-id="${esc(r.id)}"`:'data-a="tab" data-k="routines"';
  let h=bar('Today','',`<button class="ic glass" data-a="settings" aria-label="Settings">${svg('gear')}</button>`)+`<section class="hero"><p class="up">${S.cur?'In progress':day?`Week ${st.week.n} of ${st.weeks.length}, day ${day.n}`:'Up next'}</p><h1 ${name.length>14?'class="long"':''}>${esc(name)}</h1>${S.cur?'<p class="m">Pick up where you left off</p>':P.length?`<p class="m">${plural(P.length,'exercise')}, about ${minutes(P)} min</p>`:''}
  <div class="orb">${ring(wk.n,wk.goal)}${bodyArt((L=>{const w=L.filter(x=>!x.warm&&!isWarm(x));return w.length?w:L})(S.cur?S.cur.entries:P).map(x=>x.ex))}</div><p class="wkn">${wk.text}</p>
  <button class="cta" ${go_}>${S.cur?'Resume workout':day&&!day.items.length?'Add exercises':day||r?'Start workout':'Create a routine'}</button></section>`,tips='';
  if(brokenData)h+=`<div class="goal"><b class="warn">Saved data could not be read</b><p class="m">A copy was kept on this phone. If you have a backup file, import it in Settings.</p></div>`;
  if(!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches)h+=`<div class="goal"><b>Add it to your Home Screen first</b><p class="m">In Safari, tap Share, then Add to Home Screen. Log your workouts from that icon, because Safari keeps its data separately.</p></div>`;
  if(st?.over)h+=`<div class="goal"><b>You finished ${esc(p.name)}</b><p class="m">${plural(st.trained,'workout')} in ${plural(st.weeks.length,'week')}. Tell Claude how it went and ask for the next one.</p></div>`;
  if(day)h+=`<h3>Your program</h3>`+list(progRow(p,st));
  else tips+=`<div class="goal"><b>Full sets</b><p class="m">Stop when you could still do 1 or 2 more reps. End the exercise if you feel sharp or radiating pain.</p></div>`;
  if(!user&&S.sessions.length>=6&&(!S.backup||Date.now()-S.backup>30*DAY))tips+=`<div class="goal"><b>Back up your log</b><p class="m">Your history lives only on this phone. Save a copy to Files.</p><button class="pill" data-a="export">Save backup</button></div>`;
  if(P.length){
    h+=`<h3>${day?'Today\'s workout':'The plan'}</h3>`+list(P.map(planRow).join(''));
    const more=day?st.week.days.filter(d=>d!==day&&!d.session&&!d.skipped&&d.items.length).map(d=>`<button class="pill" data-a="startDay" data-id="${esc(p.id)}" data-day="${esc(d.id)}">${esc(d.name)}</button>`):[],
      rest=[...more,...S.routines.filter(x=>x!==r&&x.items.length&&(!day||x.on)).map(x=>`<button class="pill" data-a="start" data-id="${esc(x.id)}">${esc(x.name)}</button>`)];
    if(rest.length)h+=`<h3>Do another one instead</h3><div class="row wrap">${rest.join('')}</div>`;
  }
  return h+(tips?`<h3>Good to know</h3>${tips}`:'');
},
live(){
  const c=S.cur;if(!c)return V.today();
  const E=c.entries[c.i];
  let h=`<header class="nav live"><span><button class="ic glass" data-a="back" aria-label="Minimize workout">${svg('down')}</button></span><b class="n" id="clock"></b><span class="acts"><button class="pill glass" data-a="finish">Finish</button></span></header>
  <div class="track" aria-hidden="true">${c.entries.map((x,k)=>`<i class="${k===c.i?'now':''}"><b style="transform:scaleX(${x.sets.length?x.sets.filter(s=>s.d).length/x.sets.length:0})"></b></i>`).join('')}</div>`;
  if(E){
    const e=ex(E.ex),nw=!loaded(e.eq),done=E.sets.every(s=>s.d),W=isWarm(E),M=marks(E),rir=!e.u&&!W,now=E.sets.findIndex(s=>!s.d),cls=`${nw?'nw ':''}${rir?'':'nr'}`;
    const tips={plan:`Your program sets ${kg(E.sets[0]?.w??0)} kg for today.`,easy:'Same weight as last time and no extra reps. You should finish feeling fresh.',first:e.eq==='kb'?`First time. Start with ${kg(E.sets[0]?.w||S.bells[0])} kg and note how it feels.`:!nw?e.u?'First time. Pick a weight you can hold with good form.':`First time. Pick a weight you could lift about ${E.target.min+3} times.`:e.u?'First time. Go at a pace you can keep and note how long you last.':'First time. Do clean reps and note where you stop.',
      up:`You hit ${E.target.max} ${word(e)} in every set with ${kg(E.from)} kg. ${assisted(e)?'Use less assistance today.':'Time to go heavier.'}`,
      maxed:`You have reached the top of the range. ${e.u?'Make the range longer or pick a harder version.':'Lower more slowly or add a pause.'}${E.buy?` ${kg(E.buy)} kg is the next kettlebell size.`:''}`
    };
    h+=`<div class="stage"><h1>${esc(e.name)}</h1>${W?`<p class="tagline">${TAG}<span class="m">Not counted in your progress</span></p>`:''}<p class="m" style="margin-top:6px">${dose(tidy({...E.target,sets:E.sets.length,plan:E.sets.map(planOf)}),e)}${E.target.note?`. ${esc(E.target.note)}`:''}</p>
    ${e.video&&ui.vid!==E.ex?`<button class="watch" data-a="watch"><span class="th" style="background-image:url(https://i.ytimg.com/vi/${e.video}/mqdefault.jpg)"><i><svg viewBox="0 0 24 24"><path d="M4 2l18 10L4 22z"/></svg></i></span><span class="sp"><b>Watch technique</b><span class="m">${esc(e.channel||'YouTube')}</span></span></button>`:''}
    <div class="row wrap gap">${e.cues.length?`<button class="pill" data-a="cues" aria-expanded="${!!ui.cues}">${ui.cues?'Hide key points':'Key points'}</button>`:''}<button class="pill" data-a="swap">Swap</button></div>
    ${ui.cues&&e.cues.length?`<ul class="gap">${e.cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}
    ${tips[E.kind]&&!W?`<div class="goal"><b>${{plan:'Weight for today',easy:'Easier week',first:'Find your starting point',up:assisted(e)?'Use less assistance':'Go up in weight',maxed:'Make it harder'}[E.kind]}</b><p class="m">${tips[E.kind]}</p></div>`:''}
    <div class="list sets"><div class="set hd ${cls}"><span></span>${nw?'':'<span>Weight</span>'}<span>${Word(e)}</span>${rir?'<span>RIR</span>':''}<span></span></div>
    ${E.sets.map((s,j)=>{const[t,m]=M[j],on=j===now,num=(x,k)=>{const at=`data-a="editSet" data-j="${j}"${k==null?'':` data-k="${k}"`}`,of=k==null?`set ${j+1}`:`set ${j+1}, drop ${k+1}`;return`${nw?'':`<button class="v n" ${at} aria-label="Weight, ${of}">${x.w===null?'?':kg(x.w)}</button>`}<button class="v n" ${at} aria-label="${Word(e)}, ${of}">${x.r}</button>`},
      left=t==='f'?0:t?'–':s.d&&s.rir!=null?rv(s.rir):s.aim??'–';
      return`<div class="swipe" ${E.sets.length>1?`data-swipe="rmSet" data-j="${j}"`:''}><div class="under">Remove</div><div class="over set ${cls} ${s.d?'done':''} ${on?'now':''}"><button class="ty n ${t}" data-a="setKind" data-j="${j}" aria-label="Set ${j+1}, ${t?KIND[t][1]:'Normal'}. Change kind">${m}</button>${num(s)}${rir?`<button class="v n rir" data-a="setRir" data-j="${j}" aria-label="Reps in reserve, set ${j+1}">${left}</button>`:''}<button class="ok" data-a="check" data-j="${j}" aria-pressed="${s.d}" aria-label="Complete set ${j+1}">${svg('check')}</button></div></div>${on?`${(s.drops||[]).map((x,k)=>`<div class="set now ${cls}"><span></span>${num(x,k)}</div>`).join('')}${(x=>x?`<p class="hint">${x}</p>`:'')([t==='d'?'Lower the weight each time, no rest.':t==='f'?'Go to failure.':t&&!W?'Warm-up.':'',(p=>p?`Last time <span class="n">${nw?`${p.r}${unit(e)}`:`${kg(p.w)} × ${p.r}`}</span>`:'')(before(E,j))].filter(Boolean).join(' '))}`:''}`}).join('')}<button class="addrow" data-a="addSet">${svg('plus')}Add set</button></div>
    <label class="field">Notes<textarea id="enote" class="short" data-enote="${c.i}" placeholder="Seat height, grip, how it felt">${esc(E.note)}</textarea></label>${(p=>p?`<p class="m old"><b>Last note, ${date(p.t)}:</b> ${esc(p.note)}</p>`:'')(notesOf(E.ex)[0])}`;
    const nx=c.entries.findIndex((x,k)=>k!==c.i&&x.sets.some(s=>!s.d));
    if(done)h+=nx<0?`<button class="cta" style="margin-top:20px" data-a="finish">Finish workout</button>`:`<button class="cta" style="margin-top:20px" data-a="open" data-i="${nx}">Next: ${esc(ex(c.entries[nx].ex).name)}</button>`;
    h+='</div>';
  }
  h+=(c.entries.length>1?'<h3>All exercises</h3>':'')+`${list(c.entries.map((x,k)=>{const e=ex(x.ex),d=x.sets.filter(s=>s.d).length;const now=k===c.i;return c.entries.length<2?'':`<button class="it ${now?'cur':''}" data-a="open" data-i="${k}" ${now?'aria-current="true"':''}>${dot(e,x.sets[0]?.w)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${tag(x.target.warm)}${d?`${d} of ${plural(x.sets.length,'set')} done`:dose(x.target,e)}</span></span>${d===x.sets.length?`<span class="fin" role="img" aria-label="Done">${svg('check')}</span>`:now?'<span class="nowtag">Now</span>':svg('go')}</button>`}).join(''))}
  <div class="row gap wrap"><button class="pill" data-a="addLive">Add exercise</button><button class="pill" data-a="addLive" data-warm="1">Add warm-up</button><button class="pill warn" data-a="discard">Discard workout</button></div>`;
  return h;
},
summary({id}){
  const s=S.sessions.find(x=>x.id===id);if(!s)return V.today();
  const R=records(S.sessions,s),sets=work(s).flatMap(e=>e.sets);
  const pr=s.day&&S.programs.find(x=>x.id===s.rid),pw=pr&&programState(pr,S.sessions).weeks.find(w=>w.days.some(d=>d.id===s.day)),wk=weekRing(pw?{week:pw}:null);
  return`<div class="fin-top"><div class="orb sm">${ring(wk.n,wk.goal,'close')}<span class="tick">${svg('check')}</span></div></div><h1 class="mid">${esc(s.name)} done</h1><p class="wkn mid">${wk.text}</p>${pw?.over?`<div class="goal"><b>Week ${pw.n} is done</b><p class="m">Tell Claude how it felt. It can adjust the weeks ahead with what you logged.</p></div>`:''}
  <div class="stat n">${count(Math.max(1,Math.round((s.t1-s.t0)/6e4)),'minute')}${count(sets.length,'set')}${(t=>count(t,'rep'))(work(s).filter(e=>!ex(e.ex).u).flatMap(e=>e.sets).flatMap(parts).reduce((a,x)=>a+x.r,0))}</div>
  ${R.length?`<h3>New records</h3>${list(R.map(recRow).join(''),'recs')}`:S.sessions.length===1?`<div class="goal"><b>This is your starting point</b><p class="m">Records and charts compare against today from now on.</p></div>`:''}
  <label class="field">Notes<textarea id="note" data-note="${esc(id)}" placeholder="Energy, soreness, anything to remember">${esc(s.note)}</textarea></label>
  <button class="cta" style="margin-top:20px" data-a="back">Done</button>`;
},
routines(){
  const p=program(),old=S.programs.filter(x=>x!==p).sort((a,b)=>b.at-a.at);
  return bar('Plan','',`<button class="ic glass" data-a="newPlan" aria-label="New program or routine">${svg('plus')}</button>`)+`<h1>Plan</h1>
  <h3 class="first">Program</h3>${p?list(progRow(p,programState(p,S.sessions))):`<div class="goal"><b>No program yet</b><p class="m">${user?'Tell Claude your goal, how many days you can train and for how many weeks. The program it makes shows up here.':'Claude can make you one, week by week. Sign in first so it can reach this app.'}</p>${user?'<a class="pill" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a>':'<button class="pill" data-a="signin">Sign in</button>'}</div>`}
  <h3>Routines</h3>${list(S.routines.map(r=>`<button class="it" data-a="routine" data-id="${esc(r.id)}"><span class="sp"><b>${esc(r.name)}</b><span class="m">${plural(r.items.length,'exercise')}${r.on?', in rotation':''}</span></span>${svg('go')}</button>`).join(''))||'<p class="m">No routines yet.</p>'}<p class="m gap">${p?'Your program comes first on Today. Routines are there for the days you want something else.':'Routines in rotation take turns on the Today screen.'}</p>
  ${old.length?`<h3>Other programs</h3>${list(old.map(x=>progRow(x,programState(x,S.sessions))).join(''))}`:''}`;
},
program({id}){
  const p=S.programs.find(x=>x.id===id);if(!p)return head('Program')+'<p class="m gap">This program is no longer here.</p>';
  const st=programState(p,S.sessions),now=p===program();
  return head(esc(p.name)||'Untitled',`<button class="pill glass" data-a="editProgram" data-id="${esc(id)}">Edit</button>`)+`${p.about?`<p class="m">${esc(p.about)}</p>`:''}
  <div class="card gap"><b class="n">${st.done} of ${plural(st.total,'day')} done</b>${meter(st)}</div>
  ${now&&st.day&&!S.cur?st.day.items.length?`<button class="cta gap" data-a="startDay" data-id="${esc(id)}" data-day="${esc(st.day.id)}">Start ${esc(st.day.name)}</button>`:`<button class="cta gap" data-a="day" data-id="${esc(id)}/${esc(st.day.id)}">Add exercises to ${esc(st.day.name)}</button>`:''}
  <h3>Weeks</h3>${list(st.weeks.map(w=>`<button class="it" data-a="week" data-id="${esc(id)}" data-n="${w.n}"><span class="wn n ${w===st.week&&now?'now':''}">${w.n}</span><span class="sp"><b>${esc(w.focus)||`Week ${w.n}`}</b><span class="m">${w.done?`${w.done} of ${plural(w.days.length,'day')} done`:plural(w.days.length,'day')}${w.easy?', easier week':''}</span></span>${w.over?`<span class="fin" role="img" aria-label="Done">${svg('check')}</span>`:svg('go')}</button>`).join(''))}
  <p class="m gap">To change something, tell Claude. It edits the weeks you have not trained yet. You can also open a week and edit it yourself.</p>
  <div class="row wrap gap">${now?`<button class="pill" data-a="endProgram" data-id="${esc(id)}">End program</button>`:`<button class="pill" data-a="resumeProgram" data-id="${esc(id)}">Use this program</button>`}<button class="pill warn" data-a="delProgram" data-id="${esc(id)}">Delete</button></div>`;
},
week({id}){
  const[pid,n]=id.split('/'),p=S.programs.find(x=>x.id===pid),st=p&&programState(p,S.sessions),w=st?.weeks[n-1];if(!w)return head('Week')+'<p class="m gap">This week is no longer in the program.</p>';
  return head(`Week ${w.n}`)+`<p class="m">${[w.focus,w.easy?'Easier week, to recover':''].filter(Boolean).map(esc).join('. ')||esc(p.name)}</p>
  ${w.days.map(d=>`<h3>${esc(d.name)}</h3>${d.session?list(`<button class="it" data-a="session" data-id="${esc(d.session.id)}"><span class="fin" role="img" aria-label="Done">${svg('check')}</span><span class="sp"><b>Done</b><span class="m">${date(d.session.t0)}, ${setsIn(d.session)}</span></span>${svg('go')}</button>`):`${d.skipped?'<p class="m">Skipped</p>':''}${list(dayPlan(w,d).map(planRow).join(''),d.skipped?'dimmed':'')}<div class="row wrap gap">${p===program()&&!S.cur&&d.items.length?`<button class="pill" data-a="startDay" data-id="${esc(pid)}" data-day="${esc(d.id)}">Start</button>`:''}<button class="pill" data-a="day" data-id="${esc(pid)}/${esc(d.id)}">Edit</button>${p!==program()||d.skipped?'':`<button class="pill" data-a="skipDay" data-id="${esc(pid)}" data-day="${esc(d.id)}">Skip</button>`}</div>`}`).join('')}
  <h3>Edit this week</h3><label class="field">Focus<input id="wfocus" data-wfocus="${esc(id)}" value="${esc(w.focus)}" placeholder="What this week is for" autocomplete="off"></label><div class="list gap">${toggle('Easier week, to recover','easyWeek',w.easy)}</div>
  <div class="row wrap gap"><button class="pill" data-a="addDay">Add day</button>${w.days.some(d=>d.session)||st.weeks.length<2?'':'<button class="pill warn" data-a="delWeek">Delete week</button>'}</div>`;
},
progEdit({id}){
  const p=S.programs.find(x=>x.id===id);if(!p)return V.program({id});
  return head('Edit program')+`<label class="field">Name<input id="pname" data-prog="name" data-id="${esc(id)}" value="${esc(p.name)}" autocomplete="off"></label><label class="field">What it is for<textarea id="pabout" class="short" data-prog="about" data-id="${esc(id)}">${esc(p.about)}</textarea></label>
  <h3>${plural(p.weeks.length,'week')}</h3><p class="m">A new week starts as a copy of the last one. Then change what is different.</p><button class="pill gap" data-a="addWeek">Add week</button>`;
},
day({id}){
  const[pid]=id.split('/'),p=S.programs.find(x=>x.id===pid),r=dayAt(id);if(!r)return head('Day')+'<p class="m gap">This day is no longer in the program.</p>';
  return head(esc(r.name)||'Untitled')+`<label class="field">Name<input id="rname" value="${esc(r.name)}" data-rname="${esc(id)}" autocomplete="off"></label>
  ${itemList(r)}
  <button class="cta" style="margin-top:20px" data-a="addItem">Add exercise</button><button class="cta alt" style="margin-top:10px" data-a="addItem" data-warm="1">Add warm-up</button>
  <div class="row wrap gap">${p.weeks.at(-1).days.includes(r)?'':'<button class="pill" data-a="copyDay">Copy to later weeks</button>'}<button class="pill warn" data-a="delDay">Delete day</button></div>`;
},
routine({id}){
  const r=S.routines.find(x=>x.id===id);if(!r)return V.routines();
  return head(esc(r.name)||'Untitled',`<button class="pill glass" data-a="start" data-id="${esc(id)}" ${r.items.length?'':'hidden'}>Start</button>`)+
  `<label class="field">Name<input id="rname" value="${esc(r.name)}" data-rname="${esc(id)}" autocomplete="off"></label>
  <div class="list gap">${toggle('In rotation','rot',r.on)}</div>
  ${itemList(r)}
  <button class="cta" style="margin-top:20px" data-a="addItem">Add exercise</button><button class="cta alt" style="margin-top:10px" data-a="addItem" data-warm="1">Add warm-up</button>
  <div class="row wrap gap"><button class="pill" data-a="dupRoutine">Duplicate</button><button class="pill warn" data-a="delRoutine">Delete routine</button></div>`;
},
progress(){
  const L=sorted(),s=L[0];
  if(!s)return bar('Progress')+`<h1>Progress</h1><div class="goal" style="margin-top:22px"><b>Your first session starts it</b><p class="m">You will see how far you are in your program, the days you train, how much you lift and what improves in each exercise.</p></div>`;
  const p=progressProgram(),st=p&&programState(p,S.sessions),W=trainedWeeks(S.sessions,Date.now(),5),n=daysIn(W.slice(-1)),all=daysIn(W),t=sessionStats(s,ex),C=changes(S.sessions,ex),rep=C.filter(c=>c.dir!==null),up=rep.filter(c=>c.dir>0).length;
  const card=(id,name,big,rest)=>`<button class="card lvl" data-a="level" data-id="${id}"><span class="lh">${name}${svg('go')}</span><b class="lb n">${big}</b>${rest}</button>`;
  return bar('Progress')+`<h1>Progress</h1>
  ${p?card('Program','Program',`${st.done} of ${plural(st.total,'day')}`,`<span class="m">${esc(p.name)}, ${st.over?'finished':p!==program()?'not in use':`week ${st.week?.n||1} of ${st.weeks.length}`}</span>${meter(st)}`):''}
  ${card('Days','Days trained',`${plural(n,'day')} this week`,W.length>1?`<span class="m">${plural(all,'day')} in the last ${W.length} weeks</span>${calRows(W)}`:calRows(W))}
  ${card('Sessions','Last session',t.kg?`${big(t.kg)} kg lifted`:plural(t.sets,'set'),`<span class="m">${versus(s)||`${t.kg?`${plural(t.sets,'set')} in ${t.min} min`:`${t.min} min`}${L.length===1?'. This is your starting point.':''}`}</span>${L.length>1?spark(L.slice(0,12).reverse()):''}`)}
  ${C.length?card('Exercises','Exercises',rep.length?`${up} of ${rep.length} improved`:plural(C.length,'starting point'),rep.length?`<span class="chs">${rep.slice(0,4).map(c=>`<span class="ch"><span class="sp"><b>${esc(ex(c.id).name)}</b><span class="m n">${fromTo(c)}</span></span>${delta(c)}</span>`).join('')}</span>`:'<span class="m">Changes show after you repeat an exercise.</span>'):''}`;
},
levelProgram({id}){
  const p=S.programs.find(x=>x.id===id)||progressProgram();if(!p)return head('Program')+'<p class="m gap">No program has a trained day yet.</p>';
  const st=programState(p,S.sessions),W=st.week,mine=S.sessions.filter(s=>s.rid===p.id&&s.day),C=changes(mine,ex).filter(c=>c.dir!==null),done=st.done-st.trained;
  const V_=st.weeks.map(w=>({w,L:w.days.filter(d=>d.session).map(d=>sessionStats(d.session,ex))})).filter(x=>x.L.length).map(({w,L})=>({w,v:L.reduce((a,x)=>a+x.kg,0)/L.length})),most=Math.max(...V_.map(x=>x.v),1);
  const old=id?[]:S.programs.filter(x=>x!==p&&programState(x,S.sessions).trained).sort((a,b)=>b.at-a.at);
  return head(esc(p.name)||'Untitled')+`<div class="card gap"><b class="n">${st.done} of ${plural(st.total,'day')} done</b>${done?`<span class="m">, ${done} skipped</span>`:''}${meter(st)}</div>
  ${W?`<h3>Days per muscle, week ${W.n}</h3><div class="card">${muscleDays(W)}</div>`:''}
  ${V_.some(x=>x.v)?`<h3>Weight lifted by week</h3><div class="card"><p class="m">Average kg per session${V_.some(x=>x.w.easy)?'. Lighter bars are easier weeks':''}.</p><div class="bars n many">${V_.map(({w,v})=>`<button class="${w.easy?'ez':''}" data-a="week" data-id="${esc(p.id)}" data-n="${w.n}" style="height:${Math.max(16,v/most*100)}%;${BLUE}" aria-label="Week ${w.n}: ${big(v)} kg">${tiny(v)}</button>`).join('')}</div><div class="axis many m n">${V_.map(({w})=>`<span>${w.n}</span>`).join('')}</div></div>`:''}
  ${C.length?`<h3>Since it started</h3>${list(C.map(changeRow).join(''))}`:''}
  <h3>Weeks</h3>${list(st.weeks.map(w=>`<button class="it" data-a="week" data-id="${esc(p.id)}" data-n="${w.n}"><span class="wn n ${w===W&&p===program()?'now':''}">${w.n}</span><span class="sp"><b>${esc(w.focus)||`Week ${w.n}`}</b><span class="m">${w.done} of ${plural(w.days.length,'day')} done${w.easy?', easier week':''}</span></span>${w.over?`<span class="fin" role="img" aria-label="Done">${svg('check')}</span>`:svg('go')}</button>`).join(''))}
  ${old.length?`<h3>Other programs</h3>${list(old.map(x=>progRow(x,programState(x,S.sessions)).replace('data-a="program"','data-a="oldLevel"')).join(''))}`:''}`;
},
levelDays(){
  const W=trainedWeeks(S.sessions,Date.now(),8),now=new Date(),by=new Map();for(const s of sorted())if(!by.has(dayStart(s.t0)))by.set(dayStart(s.t0),s);
  if(!by.size)return head('Days trained')+'<p class="m gap">No sessions yet.</p>';
  const first=new Date(Math.min(...by.keys())),M=[];for(let d=new Date(now.getFullYear(),now.getMonth(),1);d>=new Date(first.getFullYear(),first.getMonth(),1);d=new Date(d.getFullYear(),d.getMonth()-1,1))M.push(d);
  const month=d=>{const y=d.getFullYear(),m=d.getMonth(),n=new Date(y,m+1,0).getDate(),D=Array.from({length:n},(_,i)=>new Date(y,m,i+1).getTime()),k=D.filter(t=>by.has(t)).length;
    return`<h3>${d.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h3><div class="card cald"><p class="m">${plural(k,'day')} trained</p><div class="cal n">${WD}${'<span></span>'.repeat((d.getDay()+6)%7)}${D.map((t,i)=>by.has(t)?`<button data-a="session" data-id="${esc(by.get(t).id)}" aria-label="${date(t)}, trained">${i+1}</button>`:`<span class="${t===dayStart(now)?'td':''}">${i+1}</span>`).join('')}</div></div>`};
  return head('Days trained')+`<div class="stat n lv">${count(daysIn(W.slice(-1)),'day').replace('</span>',' this week</span>')}${count(by.size,'day').replace('</span>',' in total</span>')}</div>
  ${W.length>1?`<h3>Days per week</h3><div class="card"><div class="wk" role="img" aria-label="Days trained in the last ${W.length} weeks: ${W.map(w=>daysIn([w])).join(', ')}">${(L=>L.map(n=>`<div>${Array.from({length:Math.max(...L,1)},(_,k)=>`<i class="${Math.max(...L,1)-k<=n?'f':''}"></i>`).join('')}<span class="n">${n}</span></div>`).join(''))(W.map(w=>daysIn([w])))}</div><p class="m" style="margin-top:4px">Last ${W.length} weeks. This week is on the right.</p></div>`:''}
  ${(ui.all?M:M.slice(0,3)).map(month).join('')}${!ui.all&&M.length>3?'<button class="pill gap" data-a="allHist">Show earlier months</button>':''}`;
},
levelSessions(){
  const past=sorted();if(!past.length)return head('Sessions')+'<p class="m gap">No sessions yet.</p>';
  const m=ui.level,P=past.slice(0,8).reverse().map(s=>({s,v:sessionStats(s,ex)[m]})),most=Math.max(...P.map(p=>p.v),1),vs=versus(past[0]),say=v=>m==='kg'?`${big(v)} kg`:m==='sets'?plural(v,'set'):`${v} min`;
  return head('Sessions')+`<div class="card gap"><p class="m">${{kg:'Total kg lifted (weight × reps)',sets:'Working sets',min:'Minutes'}[m]}. One bar per session${P.some(p=>easyDay(p.s))?', lighter in easier weeks':''}.</p><div class="bars n many">${P.map(({s,v})=>`<button class="${easyDay(s)?'ez':''}" data-a="session" data-id="${esc(s.id)}" style="height:${Math.max(16,v/most*100)}%;${BLUE}" aria-label="${date(s.t0)}: ${say(v)}">${tiny(v)}</button>`).join('')}</div>${seg('levelBy',m,[['kg','Volume'],['sets','Sets'],['min','Time']])}</div>
  ${vs?`<p class="m gap">Last session: ${vs}.</p>`:''}${m==='kg'?'<p class="m gap">Volume leaves out warm-ups, timed exercises and exercises without a weight.</p>':''}
  <h3>History</h3>${list((ui.all?past:past.slice(0,8)).map(s=>{const t=sessionStats(s,ex),at=placeOf(s);return`<div class="swipe" data-swipe="rmSession" data-id="${esc(s.id)}"><div class="under">Delete</div><button class="it over" data-a="session" data-id="${esc(s.id)}"><span class="sp"><b>${esc(s.name)}</b><span class="m">${at?`Week ${at.week}, `:''}${date(s.t0)}, ${setsIn(s)}${t.kg?`, ${big(t.kg)} kg`:''}</span></span>${svg('go')}</button></div>`}).join(''))}${!ui.all&&past.length>8?`<button class="pill gap" data-a="allHist">Show all ${past.length}</button>`:''}`;
},
levelExercises(){
  const C=changes(S.sessions,ex),R=sorted().flatMap(s=>records(S.sessions,s).map(r=>({...r,t:s.t0}))).slice(0,5);
  return head('Exercises')+`<p class="m">From your first session to the latest one. Tap one to see its chart.</p>
  ${C.length?`<div class="gap">${list(C.map(changeRow).join(''))}</div>`:'<p class="m gap">No exercises logged yet.</p>'}
  ${R.length?`<h3>Latest records</h3>${list(R.map(recRow).join(''))}`:''}`;
},
session({id}){
  const s=S.sessions.find(x=>x.id===id);if(!s)return V.progress();
  return head(esc(s.name))+`<p class="m" style="margin-top:6px">${date(s.t0)}, ${Math.max(1,Math.round((s.t1-s.t0)/6e4))} min. Tap a set to correct it.</p>
  ${s.entries.map((en,i)=>{const e=ex(en.ex);return`<h3>${esc(e.name)}</h3>${list(en.sets.map((x,j)=>{const[t,m]=marks(en)[j],row=(y,k,m,right)=>`<button class="it past" data-a="editOld" data-id="${esc(id)}" data-i="${i}" data-j="${j}"${k==null?'':` data-k="${k}"`}><span class="ltr n ${t}">${m}</span><span class="sp n">${setText(y,e)}</span><span class="m">${right}</span></button>`;
    return row(x,null,m,t?en.target.warm?'':KIND[t][1]:x.rir==null?'':`${rv(x.rir)} RIR${x.aim==null||rv(x.aim)===rv(x.rir)?'':`, planned ${x.aim}`}`)+(x.drops||[]).map((y,k)=>row(y,k,'','')).join('')}).join(''))}<div class="card gap"><textarea class="short" id="on${i}" data-onote="${i}" data-id="${esc(id)}" aria-label="Notes for ${esc(e.name)}" placeholder="Notes for this exercise">${esc(en.note)}</textarea><button class="pill gap" data-a="warmOld" data-id="${esc(id)}" data-i="${i}" aria-pressed="${isWarm(en)}">Warm-up</button></div>`}).join('')}
  <label class="field">Workout notes<textarea id="note" data-note="${esc(id)}">${esc(s.note)}</textarea></label><button class="pill warn gap" data-a="delSession" data-id="${esc(id)}">Delete session</button>`;
},
library(){
  return bar('Exercises','',`<button class="ic glass" data-a="newEx" aria-label="New exercise">${svg('plus')}</button>`)+`<h1>Exercises</h1><input id="q" class="find" type="search" placeholder="Search exercises" aria-label="Search exercises" value="${esc(ui.q)}" autocomplete="off">${filters()}<div id="list">${libList()}</div>`;
},
exercise({id}){
  const e=ex(id);
  return head(esc(e.name),`<button class="pill glass" data-a="editEx" data-id="${esc(id)}">Edit</button>`)+
  `<p class="m" style="margin-top:6px">${tag(e.warm)}${[EQ[e.eq],...(e.fine||e.muscles)].map(esc).join(', ')}</p>
  ${e.video?`<button class="vid" data-a="play" data-v="${e.video}" aria-label="Play technique video" style="background-image:url(https://i.ytimg.com/vi/${e.video}/hqdefault.jpg)"><i><svg viewBox="0 0 24 24"><path d="M4 2l18 10L4 22z"/></svg></i></button><p class="m">${e.channel?`Video by ${esc(e.channel)}. `:''}<a href="https://www.youtube.com/watch?v=${e.video}" target="_blank" rel="noopener">Open in YouTube</a></p>`:`<div class="goal"><b>No video yet</b><p class="m">Find one you like, then tap Edit to add its link.</p><a class="pill" style="text-decoration:none" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.name+' exercise technique')}" target="_blank" rel="noopener">Search YouTube</a></div>`}
  ${e.cues.length?`<h3>Key points</h3><ul>${e.cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}
  ${(N=>N.length?`<h3>Your notes</h3>${N.slice(0,10).map(n=>`<div class="note"><span class="m">${date(n.t)}</span><p>${esc(n.note)}</p></div>`).join('')}`:'')(notesOf(id))}
  ${lastOf(id)?`<h3>Your progress</h3><div class="card">${chart(id)}</div>`:''}`;
},
editEx(){
  const d=draft;
  return head(d.isNew?'New exercise':'Edit exercise')+`<label class="field">Name<input id="xname" data-d="name" value="${esc(d.name)}" autocomplete="off"></label>
  <div class="field">Equipment<div class="row wrap">${Object.entries(EQ).map(([k,n])=>`<button class="pill" data-a="dEq" data-k="${k}" aria-pressed="${d.eq===k}">${n}</button>`).join('')}</div></div>
  <div class="field">Body part<div class="row wrap">${MUSCLES.map(m=>`<button class="pill" data-a="dMus" data-k="${m}" aria-pressed="${d.muscles.includes(m)}">${m}</button>`).join('')}</div></div>
  <div class="field">Counting${seg('dSide',d.side?'1':'',[['','Total'],['1','Per side']])}${seg('dUnit',d.u||'',[['','Reps'],['s','Seconds'],['m','Minutes']])}</div>
  <div class="list gap">${toggle('Usually a warm-up','dWarm',d.warm)}</div>
  <label class="field">YouTube link<input id="xurl" data-d="url" type="url" inputmode="url" value="${esc(d.url)}" placeholder="https://youtu.be/…" autocomplete="off"></label>
  <label class="field">Key points, one per line<textarea id="xcues" data-d="cues">${esc(d.cues)}</textarea></label>
  <button class="cta" style="margin-top:22px" data-a="saveEx">Save exercise</button>${d.isNew?'':`<button class="pill warn gap" data-a="delEx">Remove from library</button>`}`;
},
  signin(){
    const f=ui.auth||{};
    return head(f.sent?'Check your email':'Sign in')+(f.sent?`<p class="m" style="margin-top:6px">${f.email?`We sent it to ${esc(f.email)}. It`:'The email'} can take a minute, and it may land in spam.</p><p class="m gap">Type the code. If the email has a link instead, open it, tap Copy sign-in and paste it here.</p><label class="field">Code or copied sign-in<input id="code" data-auth="code" autocomplete="one-time-code" value="${esc(f.code||'')}"></label><button class="cta" style="margin-top:20px" data-a="verify" ${f.busy?'disabled':''}>Sign in</button><button class="cta alt" style="margin-top:10px" data-a="otherEmail">Use another email</button>`
    :`<p class="m" style="margin-top:6px">Your routines and history are saved in your account, so you can use them on another phone and with Claude. The first time, this creates the account.</p><label class="field">Email<input id="email" data-auth="email" type="email" inputmode="email" autocomplete="email" value="${esc(f.email||'')}"></label><button class="cta" style="margin-top:20px" data-a="sendCode" ${f.busy?'disabled':''}>Continue</button><button class="cta alt" style="margin-top:10px" data-a="haveCode">I already have a code or link</button>`);
  },
  // Where the link in the email lands. On iPhone it opens in Safari, which does not share data with the Home Screen app.
  link(){return head('Almost there')+`<p class="m" style="margin-top:6px">Tap Copy sign-in. Then open the app from your Home Screen, go to Settings, Sign in, and paste it there. Do not send it to anyone, because it opens your account.</p><button class="cta" style="margin-top:20px" data-a="copyLink">Copy sign-in</button><button class="cta alt" style="margin-top:10px" data-a="useHere">Sign in here, in this browser</button>`},
  assistant(){
    const M=Object.entries(S.memories).sort((a,b)=>b[1].at-a[1].at);
    return head('Claude')+`<p class="m" style="margin-top:6px">Claude can see your program, routines, progress and notes, create or change programs and routines, and add exercises that are missing from the library. It cannot touch your workout history.</p>
    <h3>Connect it</h3><ol><li>On a computer, open claude.ai, then Customize, Connectors.</li><li>Tap Add custom connector and paste this address.</li><li>Tap Connect, sign in with the same email and allow access.</li></ol><p class="addr">${esc(CLOUD.url)}/functions/v1/mcp</p><button class="pill gap" data-a="copyUrl">Copy address</button>
    <h3>Changes from your assistant</h3>${ui.changes?list(ui.changes.map(c=>`<div class="it"><span class="sp"><b>${esc(c.summary)}</b><span class="m">${date(Date.parse(c.at))}${c.client?`, ${esc(c.client)}`:''}${c.undone?', undone':''}</span></span>${c.undone?'':`<button class="pill" data-a="undoChange" data-id="${c.id}">Undo</button>`}</div>`).join(''))||'<p class="m">Nothing yet.</p>':`<p class="m">${navigator.onLine?'Loading':'Connect to the internet to see them.'}</p>`}
    <h3>What it remembers about you</h3>${list(M.map(([id,m])=>`<div class="it"><span class="sp"><b>${esc(m.text)}</b><span class="m">${date(m.at)}</span></span><button class="ic" data-a="forget" data-id="${esc(id)}" aria-label="Forget this">${svg('minus')}</button></div>`).join(''))||'<p class="m">Nothing yet. Tell Claude about your goals, injuries or schedule.</p>'}`;
  },
settings(){
  const step=(n,k,v,a,b)=>`<div class="step"><span class="sp">${n}</span><button class="ic" data-a="setN" data-k="${k}" data-v="${a}" aria-label="Less">${svg('minus')}</button><b class="n">${v}</b><button class="ic" data-a="setN" data-k="${k}" data-v="${b}" aria-label="More">${svg('plus')}</button></div>`;
  const steps=[1,2,2.5,5,10],si=Math.max(0,steps.indexOf(S.step));
  return head('Settings',`<span class="m">Version ${RELEASE}</span>`)+accountCard()+`<h3>Weights</h3><div class="list"><button class="it" data-a="bells"><span class="sp"><b>Kettlebells you own</b><span class="m">${S.bells.map(kg).join(', ')} kg</span></span>${svg('go')}</button>${step('Weight increase','step',`${S.step} kg`,steps[Math.max(0,si-1)],steps[Math.min(steps.length-1,si+1)])}</div><p class="m gap">The increase is for barbells, dumbbells, cables and machines, when you reach the top of your reps. A program can set its own weights.</p>
  <h3>Workout</h3><div class="list">${toggle('Sound when rest ends','soundT',S.sound)}</div>
  <h3>Your data</h3><p class="m">${user?'Your log is saved in your account. You can also keep a copy as a file.':'Everything stays on this phone. Deleting the app deletes your log, so save a backup now and then.'}${S.backup?` Last backup: ${date(S.backup)}.`:''}</p><div class="row wrap gap"><button class="pill" data-a="export">Save backup</button><button class="pill" data-a="import">Import backup</button><button class="pill warn" data-a="erase">Erase all</button></div><input type="file" id="file" accept=".json,application/json" hidden>
  <h3>What the research says</h3>${SOURCES.map(([t,d,s,u])=>`<div style="padding:10px 0"><b>${t}</b><p>${d}</p><a class="m" href="${u}" target="_blank" rel="noopener">${s}</a></div>`).join('')}<p class="m gap">These are general findings. Your program can differ when your goal needs it.</p>
  <h3>Exercise library</h3><p class="m">${ALL.length.toLocaleString('en-US')} exercises. Part of the names and muscles come from <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener">Free Exercise DB</a>, which is in the public domain. Videos play from YouTube and belong to their channels.</p><p class="m gap">Muscle map: Humanome (humanome.co), from Z-Anatomy and BodyParts3D, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Recolored and cropped.</p>`;
}};
const recRow=r=>{const e=ex(r.ex);return`<button class="it" data-a="exercise" data-id="${esc(r.ex)}">${dot(e,r.w)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${!loaded(e.eq)?`${r.r} ${word(e)} in a set`:r.kind==='weight'?`${kg(r.w)} kg, your heaviest yet`:`${r.r} ${word(e)} with ${kg(r.w)} kg`}${r.t?`, ${date(r.t)}`:''}</span></span></button>`};
const chips=(a,on,L)=>`<div class="scrollx">${L.map(([k,n])=>`<button class="pill" data-a="${a}" data-k="${k}" aria-pressed="${on(k)}">${n}</button>`).join('')}</div>`;
// Body parts first. Parts with several muscles open a second row to narrow it down.
const part=()=>GROUP[ui.mus]||ui.mus;
const filterRows=()=>{const g=part(),sub=FINES.filter(m=>GROUP[m]===g);return`${chips('mus',k=>k===g,[['all','All body parts'],...MUSCLES.map(m=>[m,m])])}${sub.length>1?chips('mus',k=>k===ui.mus,[[g,`All ${g.toLowerCase()}`],...sub.filter(m=>m!==g).map(m=>[m,m])]):''}${chips('eq',k=>k===ui.eq,[['all','All equipment'],['warm','Warm-up'],...Object.entries(EQ)])}`};
const filters=()=>`<div class="filters">${filterRows()}</div>`;
const resetList=()=>{ui.rest=false;ui.warm=false;ui.q='';ui.eq='all';ui.mus='all';ui.n=PAGE};
const filter=(k,v)=>{ui.rest=false;ui[k]=v;ui.n=PAGE;const el=$('#sheet .filters')||$('.filters'),x=[...el.querySelectorAll('.scrollx')].map(d=>[d.querySelector('button').dataset.a+d.children.length,d.scrollLeft]);
  el.innerHTML=filterRows();for(const d of el.querySelectorAll('.scrollx')){const o=x.find(y=>y[0]===d.querySelector('button').dataset.a+d.children.length);if(o)d.scrollLeft=o[1]}
  lists()};
// Search ignores hyphens, plurals and common gym abbreviations.
const flat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^a-z0-9.]+/g,' ').trim();
const SHORT={db:'dumbbell',kb:'kettlebell',bb:'barbell',rdl:'romanian deadlift',ohp:'overhead press',bss:'bulgarian split squat',one:'single',oh:'overhead',tricep:'triceps',bicep:'biceps',flye:'fly',flys:'fly',flies:'fly',skullcrusher:'skull crusher',pressdown:'pushdown',chinup:'chin up',core:'abs'};
const SAME=[['pec deck','chest fly machine'],['military press','overhead press'],['two hand','two arm'],['rear foot elevated split squat','bulgarian split squat'],['hamstring curl','leg curl'],['bodyweight squat','air squat'],['swiss ball','stability ball'],['farmers walk','farmers carry'],['rower','rowing machine'],['bar dip','strict dip']];
const singular=w=>w.length>3&&w.endsWith('s')&&!w.endsWith('ss')?w.slice(0,-1):w;
const HAY=new WeakMap();
const hay=e=>{let h=HAY.get(e);if(!h){const n=flat(e.name),t=flat([EQ[e.eq],...e.muscles,...(e.fine||base[e.id]?.fine||[]),e.channel].join(' '));h={n,w:n.split(' '),c:n.replaceAll(' ',''),t:t.split(' ')};HAY.set(e,h)}return h};
const terms=q=>{let f=flat(q).split(' ').map(w=>SHORT[w]||SHORT[singular(w)]||w).join(' ');for(const[a,b]of SAME)f=f.replace(a,b);return f.split(' ').filter(Boolean).map(singular)};
let REST=0;
function found(){
  REST=0;
  const m=ui.mus,L=library().filter(e=>(ui.eq==='all'||(ui.eq==='warm'?e.warm:e.eq===ui.eq))&&(m==='all'||(MUSCLES.includes(m)?e.muscles.includes(m):(e.fine||base[e.id]?.fine)?.includes(m))));
  const T=terms(ui.q),mine=new Set([...S.routines.flatMap(r=>r.items.map(i=>i.ex)),...(program()?.weeks||[]).flatMap(w=>w.days.flatMap(d=>d.items.map(i=>i.ex))),...S.sessions.flatMap(s=>s.entries.map(x=>x.ex))]),own=e=>mine.has(e.id)||S.custom[e.id];
  if(!T.length){const a=[],b=[],c=[],w=[];for(const e of L)(ui.warm&&e.warm?w:own(e)?a:e.pop?b:c).push(e);
    // With a body part chosen, exercises where it is the main muscle go first.
    if(m!=='all'){const main=e=>{const f=(e.fine||base[e.id]?.fine||[])[0];return f===m||GROUP[f]===m?0:1};for(const g of[w,a,b,c])g.sort((x,y)=>main(x)-main(y))}
    // The long tail stays behind a button. Search always looks through everything.
    if(!ui.rest&&a.length+b.length>=8){REST=c.length;return[['Warm-ups',w],['Yours',a],['Popular',b]].filter(g=>g[1].length)}
    return[['Warm-ups',w],['Yours',a],['Popular',b],[ui.eq==='all'&&m==='all'?'All other exercises':'More',c]].filter(g=>g[1].length)}  const all=flat(ui.q).replaceAll(' ',''),R=[];
  for(const e of L){
    const h=hay(e);let s=h.w.length;
    if(!(all.length>3&&h.c.includes(all)))for(const t of T){if(h.w.some(w=>w.startsWith(t)))continue;if(h.t.some(w=>w.startsWith(t))){s+=6;continue}s=-1;break}
    if(s<0)continue;
    if(own(e))s-=4;if(e.pop)s-=3;if(ui.warm&&e.warm)s-=4;if(h.w[0].startsWith(T[0]))s-=1;
    R.push([s,e]);
  }
  return R.length?[[plural(R.length,'result'),R.sort((a,b)=>a[0]-b[0]).map(r=>r[1])]]:[];
}
// Shows one page at a time, because the library has thousands of rows.
let FOUND=[];
function rows(a,from){
  let k=0,h='';const end=ui.n;
  for(const[title,L]of FOUND){
    for(let i=0;i<L.length;i++,k++){
      if(k<from||k>=end)continue;const e=L[i];
      if(i===0)h+=`<h3>${title}</h3>`;
      h+=`<button class="it" data-a="${a}" data-id="${esc(e.id)}">${mapThumb(e)}<span class="sp"><b>${esc(e.name)}</b><span class="m">${tag(e.warm)}${[EQ[e.eq],...(e.fine||e.muscles).slice(0,2)].map(esc).join(', ')}</span></span></button>`;
    }
  }
  return h+(k>end?'<button class="pill gap more" data-a="more">Show more</button>':REST?`<button class="pill gap rest" data-a="rest_">Show ${REST.toLocaleString('en-US')} more</button>`:'');
}
const libList=(a='exercise')=>{FOUND=found();return rows(a,0)||'<p class="m gap">Nothing matches. Try another word, clear the filters or create the exercise.</p>'};
// Loads the next page before the person reaches the end.
const near=new IntersectionObserver(E=>{if(E.some(x=>x.isIntersecting))A.more()},{rootMargin:'600px'});
const watchMore=()=>{near.disconnect();const m=$('.more');if(m)near.observe(m)};

function chart(id){
  const e=ex(id),side=e.side?2:1,P=logs(S.sessions,id).slice(-10).map(h=>{const b=best(h.sets);return{id:h.s.id,t:h.s.t0,w:b.w,reps:b.r,weight:b.w,volume:h.sets.reduce((a,s)=>a+parts(s).reduce((n,x)=>n+(loaded(e.eq)?x.w||0:1)*x.r,0)*side,0)}});
  const ms=!loaded(e.eq)?['reps','volume']:e.u?['reps','weight']:['reps','weight','volume'],m=ms.includes(ui.metric)?ui.metric:loaded(e.eq)&&e.eq!=='kb'?'weight':'reps';
  const max=Math.max(...P.map(p=>p[m]),1),col=p=>e.eq==='kb'?cvar(p.w):'--c:var(--ink);--o:var(--bg)';
  const short=v=>v>=1000?(v/1000).toFixed(1)+'k':kg(v);
  const g=[];if(loaded(e.eq))for(const p of P){const l=g.at(-1);l&&l.w===p.w?l.n++:g.push({w:p.w,n:1})}
  const text={reps:`${Word(e)} in your best set${e.side?', per side':''}`,weight:'Heaviest weight, in kg',volume:!loaded(e.eq)?`Total ${word(e)}`:'Total kg lifted (weight × reps)'}[m];
  return`<p class="m" style="margin-top:4px">${text}. One bar per session.</p><div class="bars n">${P.map(p=>`<button data-a="session" data-id="${esc(p.id)}" style="height:${Math.max(16,p[m]/max*100)}%;${col(p)}" aria-label="${date(p.t)}: ${kg(p[m])}">${short(p[m])}</button>`).join('')}</div>
  ${m==='reps'&&g.length?`<div class="axis m n">${g.map(x=>`<span style="flex:${x.n};max-width:${x.n*70}px">${kg(x.w)}${x.n>1||g.length<4?' kg':''}</span>`).join('')}</div>`:''}
  ${seg('metric',m,ms.map(k=>[k,{reps:e.u?'Time':'Reps',weight:'Weight',volume:'Volume'}[k]]))}`;
}

/* ---------- Account ---------- */
const SYNC=KEY+'-sync',FACTORY=Object.fromEntries(ROUTINES.map(x=>{const{id,...d}=routineOf(x);return[id,mark(d)]}));
let user=null,sb=null,shadow=null,syncT,syncing=false,syncState='';
try{shadow=upgrade(JSON.parse(localStorage.getItem(SYNC)))}catch{}
const accountCard=()=>!CLOUD?'':user?`<h3>Account</h3><p class="m">${esc(user.email)}. <span id="sync">${syncText()}</span></p><div class="row wrap gap"><button class="pill" data-a="assistant">Claude</button><button class="pill" data-a="syncNow">Sync now</button><button class="pill" data-a="signOut">Sign out</button><button class="pill warn" data-a="delAccount">Delete account</button></div>`
  :`<h3>Account</h3><p class="m">Sign in to save your log online and let Claude make your programs.</p><button class="pill gap" data-a="signin">Sign in</button>`;
const syncText=()=>({ok:'Everything is saved.',busy:'Saving.',off:'Changes will be saved when you have internet.',bad:'Could not save online. It will try again.'})[syncState]||'';
const setSync=x=>{syncState=x;const el=$('#sync');if(el)el.textContent=syncText()};
const fixRow=(kind,id,d)=>{ownEx=S.custom;if(kind==='settings'){const o={...d};if('bells'in o)o.bells=bellsOf(o.bells);for(const[k,v]of[['step',2.5],['goal',3]])if(k in o)o[k]=num(o[k],v);if('hidden'in o)o.hidden=[...new Set((Array.isArray(o.hidden)?o.hidden:[]).map(exId))];if('start'in o)o.start=o.start?num(o.start):null;return o}
  if(kind==='memory')return{text:String(d.text),at:num(d.at)};const{id:_,...x}=kind==='routine'?routineOf({...d,id},S.hinge):kind==='session'?sessionOf({...d,id}):kind==='program'?programOf({...d,id}):customOf(id,d);return x};
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
async function cloud(){
  if(sb)return sb;if(!window.supabase)await script('supabase.js');
  sb=window.supabase.createClient(CLOUD.url,CLOUD.key,{auth:{storageKey:'kettlebell-auth',detectSessionInUrl:false}});
  sb.auth.onAuthStateChange((ev,s)=>{user=s?.user||null;if(ev==='SIGNED_OUT')keepIfIdle()});
  return sb;
}
const keepIfIdle=()=>{if(!sheetFn&&!document.activeElement?.matches('input,textarea'))keep()};
const syncSoon=()=>{if(!user)return;clearTimeout(syncT);syncT=setTimeout(sync,2500)};
async function sync(){
  if(!user||syncing)return;
  if(!navigator.onLine)return setSync('off');
  // An open sheet or text field may hold a routine that is about to change.
  if(sheetFn||document.activeElement?.matches('input,textarea'))return syncSoon();
  syncing=true;setSync('busy');let changed=false,copies=[];
  try{
    if(shadow?.owner!==user.id)shadow=emptyShadow(user.id);
    S.tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
    for(let k=0;k<4;k++){
      const got=[];
      for(let from=shadow.cursor;;){const{data,error}=await sb.from('items').select('kind,id,data,deleted,rev').gt('rev',from).order('rev').limit(500);if(error)throw error;got.push(...data);if(data.length<500)break;from=data.at(-1).rev}
      const R=pull(S,shadow,got,fixRow,FACTORY,uid);changed||=R.changed;copies.push(...R.copies);LIB=null;
      if(!store())throw Error('storage');localStorage.setItem(SYNC,JSON.stringify(shadow));
      let stale=0;const L=pending(S,shadow);
      for(let i=0;i<L.length;i+=100){
        const part=structuredClone(L.slice(i,i+100)),{data,error}=await sb.rpc('push',{changes:part.map(({h,...c})=>c)});if(error)throw error;
        pushed(shadow,part,data.done);localStorage.setItem(SYNC,JSON.stringify(shadow));stale+=data.stale.length;
      }
      if(!stale)break;
    }
    setSync(pending(S,shadow).length?'busy':'ok');
    if(copies.length)toast(`Changed in two places. Your version was kept as ${copies[0]}.`);
  }catch(e){setSync(navigator.onLine?'bad':'off')}
  finally{syncing=false}
  if(changed)keepIfIdle();
  if(syncState==='busy')syncSoon();
}
async function loadChanges(){try{const{data,error}=await(await cloud()).from('changes').select('id,at,client,summary,undone').order('id',{ascending:false}).limit(30);if(error)throw error;ui.changes=data;if(top()?.t==='assistant')keep()}catch{if(top()?.t==='assistant')toast('The changes could not be loaded.')}}
async function resume(){ // Signs back in without waiting for the network.
  if(!CLOUD||!localStorage.getItem('kettlebell-auth'))return;
  try{const{data}=await(await cloud()).auth.getSession();user=data.session?.user||null;if(user){keepIfIdle();sync()}}catch{}
}
function wipePhone(){S=fresh();shadow=null;try{localStorage.removeItem(SYNC)}catch{}store()}

/* ---------- Sheets and toast ---------- */
let sheetFn=null,focusBack=null;
const lock=on=>{document.body.style.overflow=on?'hidden':'';$('#app').inert=$('#tabs').inert=on};
let motion=null;
function sheet(fn){
  const el=$('#sheet');if(!sheetFn)focusBack=document.activeElement;
  sheetFn=fn;el.innerHTML=`<button class="dim" data-a="close" aria-label="Close" tabindex="-1"></button><div class="panel" role="dialog" aria-modal="true" tabindex="-1"><div class="grip"><i></i></div><div class="body">${fn()}</div></div>`;
  el.hidden=false;lock(true);motion=sheetMotion(el,v=>closeSheet(v));motion.enter();$('.panel',el).focus({preventScroll:true});
}
// The sheet stops answering at once and its picture finishes sliding down.
function closeSheet(v){
  if(!sheetFn)return;sheetFn=null;pend=null;const el=$('#sheet'),g=document.createElement('div');g.className='sh leaving';g.inert=true;g.append(...el.childNodes);g.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
  el.after(g);el.hidden=true;motion.exit(v,()=>g.remove());motion=null;lock(false);focusBack?.isConnected&&focusBack.focus({preventScroll:true});
}
let pend=null; // What the open sheet is editing, or the action it confirms.
const ask=(title,text,label,fn)=>{sheet(()=>`<h2>${title}</h2><p class="m" style="font-size:16px">${text}</p><button class="cta ${/^(Discard|Erase|Delete)/.test(label)?'red':''}" style="margin-top:20px" data-a="yes">${label}</button><button class="cta alt" style="margin-top:10px" data-a="close">Cancel</button>`);pend={fn}};
let toastT,undoFn;
function toast(t,undo){undoFn=undo;const el=$('#toast');el.innerHTML=`<span>${esc(t)}</span>${undo?'<button data-a="undo">Undo</button>':''}`;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),undo?6000:3000)}
const stepper=(label,k,v,sm)=>`<b>${label}</b><div class="big ${sm?'sm':''}"><button data-a="bump" data-k="${k}" data-v="-1" aria-label="Less">−</button><input class="n" id="p-${k}" data-p="${k}" inputmode="decimal" value="${v===null?'':kg(v)}" placeholder="0" aria-label="${label}" autocomplete="off"><button data-a="bump" data-k="${k}" data-v="1" aria-label="More">+</button></div>`;
function setSheet(set,e,n,onSave,onDel){
  sheet(()=>`<h2>${esc(e.name)}</h2><p class="m" style="margin-bottom:18px">${n}</p>${stepper(Word(e)+(e.side?' per side':''),'r',pend?pend.r:set.r)}
  ${e.eq==='kb'?`<b>Kettlebell (kg)</b><div class="bells">${[...new Set([...S.bells,...(set.w?[set.w]:[])])].sort((a,b)=>a-b).map(b=>`<button class="bell n" style="${cvar(b)}" data-a="bell" data-k="${b}" aria-pressed="${b===(pend?pend.w:set.w)}" aria-label="${b} kilos">${b}</button>`).join('')}<button class="pill" data-a="moreBells">More sizes</button></div>`:loaded(e.eq)?stepper('Weight (kg)','w',pend?pend.w:set.w,1):''}
  <button class="cta" data-a="saveSet">Save set</button>${onDel?`<button class="cta alt" style="margin-top:10px" data-a="delSet">Remove set</button>`:''}`);
  pend={r:set.r,w:set.w,eq:e.eq,inc:inc(e),onSave,onDel};
}
// Kinds of sets, and reps in reserve for the normal ones. The same picker works during a workout and in a routine or program.
const kindPicker=(e,p)=>`<div class="list">${[['','Normal','Stop with some reps in reserve'],['w','Warm-up','Does not count in your progress'],['f','To failure',e.u?'Hold until you cannot keep good form':'Go until you cannot do another clean rep'],...(loaded(e.eq)&&!e.u?[['d','Drop set','Lower the weight and keep going, no rest']]:[])].map(([t,n,m])=>`<button class="it past" data-a="kind" data-t="${t}" aria-pressed="${(p.t||'')===t}"><span class="ltr n ${t}">${t?KIND[t][0]:'1'}</span><span class="sp"><b>${n}</b><span class="m">${m}</span></span></button>`).join('')}</div>
  ${p.t==='d'?`<h3>Times to lower the weight</h3>${nums('kindDrops',[1,2,3,4],p.drops||2)}`:p.t||e.u?'':`<h3>Reps in reserve (RIR)</h3><p class="m">How many more you could still do when you stop. Tap again to clear it.</p>${nums('kindRir',[0,1,2,3,4],p.rir)}`}`;
const nums=(a,L,on,big)=>`<div class="nums">${L.map(v=>`<button class="n" data-a="${a}" data-v="${v}" aria-pressed="${on!=null&&(big?rv(on)===rv(v):on===v)}">${big?rv(v):v}</button>`).join('')}</div>`;
// After the last normal set, one question: how many more reps were left. Skipping it saves nothing.
const skipped=new WeakSet();
const askAt=()=>{
  const E=top()?.t==='live'&&S.cur?.entries[S.cur.i];if(!E||ex(E.ex).u||isWarm(E))return-1;
  if(ui.ask?.E===E&&E.sets[ui.ask.j]?.d)return ui.ask.j;
  const j=E.sets.findLastIndex(s=>!s.t);return j>=0&&E.sets[j].d&&E.sets[j].rir==null&&!skipped.has(E)?j:-1;
};
function askLeft(){
  const el=$('#ask'),j=askAt(),on=j>=0;el.classList.toggle('on',on);el.inert=!on;document.body.classList.toggle('asking',on);if(!on)return;
  const E=entry(),s=E.sets[j];
  morph(el,`<div class="row"><div class="sp"><b>How many more could you do?</b><p class="m">Set ${marks(E)[j][1]}${s.aim==null?'':`. The plan was ${s.aim} RIR`}</p></div><button class="pill" data-a="leftSkip">${s.rir==null?'Skip':'Close'}</button></div>${nums('left',[0,1,2,3,4],s.rir,true)}<div class="ends"><span>None</span><span>Plenty</span></div>`);
}
// Keeps the set that was just done in sight, above the question.
const clearAsk=j=>{const el=$('#ask');if(!el.classList.contains('on'))return;const r=document.querySelectorAll('.sets .ok')[j]?.getBoundingClientRect(),over=r?r.bottom+14-el.offsetTop:0;if(over>0)scrollBy({top:over,behavior:calm()?'auto':'smooth'})};
const picker=(title,action,warm)=>{resetList();ui.warm=!!warm;pickA=action;sheet(()=>`<h2>${title}</h2><input id="pq" class="find" type="search" placeholder="Search exercises" aria-label="Search exercises" value="${esc(ui.q)}" autocomplete="off">${filters()}<div id="plist">${libList(action)}</div>`);watchMore()};
let pickA='exercise';

/* ---------- Workout ---------- */
const makeEntry=t=>{const s=hint(t);return{ex:t.ex,target:target(t),kind:s.kind,from:s.from||0,buy:s.buy||null,note:'',sets:s.sets}};
const defaultT=(id,warm)=>{
  const e=ex(id),n=3;
  if(warm)return{ex:id,sets:1,...(e.u==='m'?{min:5,max:5}:e.u?{min:30,max:30}:{min:10,max:10}),rest:0,note:'',warm:true};
  if(e.u==='m')return{ex:id,sets:1,min:10,max:20,rest:0,note:''};
  if(e.eq==='stretch')return{ex:id,sets:2,min:e.u?30:8,max:e.u?30:10,rest:15,note:''};
  return{ex:id,sets:n,...(e.u?{min:20,max:40}:{min:8,max:12}),rest:e.u?60:120,note:''};
};
function start(id){
  const r=S.routines.find(x=>x.id===id);if(!r)return;
  S.cur={id:uid(),rid:r.id,name:r.name,t0:Date.now(),t1:0,note:'',i:0,rest:null,entries:r.items.map(i=>makeEntry(i))};
  save();go({t:'live'});
}
function startDay(p,w,d){
  S.cur={id:uid(),rid:p.id,day:d.id,name:d.name,t0:Date.now(),t1:0,note:'',i:0,rest:null,entries:dayPlan(w,d).map(makeEntry)};
  save();go({t:'live'});
}
function finish(){
  const c=S.cur,entries=c.entries.map(e=>({...e,sets:e.sets.filter(s=>s.d)})).filter(e=>e.sets.length||e.note?.trim());
  const s={id:c.id,rid:c.rid,name:c.name,t0:c.t0,t1:Date.now(),note:'',...(c.day?{day:c.day}:{}),entries};
  S.sessions.push(s);S.start??=s.t0;S.cur=null;save();
  navigator.storage?.persist?.().catch(()=>{});
  turn('push',()=>{stack[stack.length-1]={t:'summary',id:s.id};render();scrollTo(0,0)});tapFeel();document.querySelectorAll('#app [data-count]').forEach(countUp);
}
let ctx,wake;
const audio=()=>{try{ctx??=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume()}catch{}};
function beep(){if(!S.sound||!ctx)return;[0,.22,.44].forEach((d,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+d;o.frequency.value=i===2?1175:880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.21)})}
async function awake(on){try{if(on&&!wake&&document.visibilityState==='visible'){wake=await navigator.wakeLock?.request('screen');wake?.addEventListener('release',()=>wake=null)}else if(!on&&wake){await wake.release();wake=null}}catch{}}
function tick(){
  const live=top()?.t==='live'&&S.cur,bar=$('#bar');awake(!!live);
  if(S.cur?.rest&&S.cur.rest.end<=Date.now()){const late=Date.now()-S.cur.rest.end;S.cur.rest=null;save();if(late<3000){beep();navigator.vibrate?.([200,100,200])}if(live)toast('Rest is over. Next set.')}
  const r=live&&S.cur.rest,mini=$('#mini'),show=!!S.cur&&!top()&&tab!=='today';
  bar.classList.toggle('on',!!r);bar.inert=!r;mini.classList.toggle('on',show);mini.inert=!show;document.body.classList.toggle('busy',show||!!r);
  if(S.cur){
    const t=mmss((Date.now()-S.cur.t0)/1000),cl=$('#clock');if(cl)cl.textContent=t;
    if(show){const E=S.cur.entries[S.cur.i],e=E&&ex(E.ex),q=S.cur.rest,key=(E?.ex||'')+(E?.sets[0]?.w??'');if(mini.dataset.k!==key){mini.dataset.k=key;$('.mi',mini).innerHTML=e?dot(e,E.sets[0]?.w):''}
      $('.mt',mini).textContent=e?.name||S.cur.name;$('.ms',mini).textContent=q?`Rest, ${mmss(Math.ceil((q.end-Date.now())/1000))} left`:`${S.cur.name}, ${t}`}
  }
  if(r){const left=(r.end-Date.now())/1000;$('#left').textContent=mmss(Math.ceil(left));$('#arc').style.strokeDashoffset=100*(1-clamp(left/(r.len||left),0,1))}
}
setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){tick();sync()}else if(user&&syncT){clearTimeout(syncT);sync()}});
addEventListener('online',()=>sync());

/* ---------- Actions ---------- */
const entry=()=>S.cur.entries[S.cur.i],dayAt=id=>{const[p,d]=id.split('/');return S.programs.find(x=>x.id===p)?.weeks.flatMap(w=>w.days).find(x=>x.id===d)},
  routine=()=>top().t==='day'?dayAt(top().id):S.routines.find(r=>r.id===top().id),
  here=()=>{const[id,n]=top().id.split('/'),p=S.programs.find(x=>x.id===id);return{p,n:+n,w:p.weeks[n-1]}},
  dayId=p=>dayIds(p,S.sessions);
const resheet=()=>{const b=$('#sheet .body');if(b&&sheetFn)b.innerHTML=sheetFn()};
const redrop=(s,e)=>lighter(e.eq,s.w,S.bells,assisted(e)?-S.step:S.step,s.drops.length).forEach((w,i)=>s.drops[i].w=w);
// Changes one set of the workout in progress. A set that becomes a warm-up, a drop set or working gets its weight and reps again, unless it is done.
function changeKind(E,j,p){
  const s=E.sets[j],e=ex(E.ex),was=warmSet(E,s)?'w':s.t==='d'?'d':'',now=p.t==='w'||p.t==='d'?p.t:'';
  if(E.target.warm){delete E.target.warm;for(const x of E.sets)x.t='w'}
  for(const k of['t','aim','rir'])delete s[k];if(p.t)s.t=p.t;else if(p.rir!=null)s.aim=p.rir;
  if(p.t==='d'){const old=s.drops||[],n=p.drops||2;s.drops=Array.from({length:n},(_,i)=>old[i]||{w:s.w,r:s.r});if(old.length!==n)redrop(s,e)}else delete s.drops;
  if(was!==now&&!s.d){const n=fillSets(e,{...tidy({...E.target,plan:E.sets.map(planOf)}),ex:E.ex},S.sessions,S.bells,S.step).sets[j];s.w=n.w??s.w;s.r=n.r;if(n.drops)s.drops=n.drops}
  ui.ask=null;save();render();
}
const removable=(list,x,msg)=>{const i=list.indexOf(x);list.splice(i,1);save();toast(msg,()=>{list.splice(Math.min(i,list.length),0,x);save();render()})};
const A={
  tab(d){if(tab===d.k&&!stack.length)return scrollTo({top:0,behavior:calm()?'auto':'smooth'});tab=d.k;resetList();render();scrollTo(0,0)},back,close(){closeSheet()},
  undo(){$('#toast').classList.remove('on');undoFn?.()},
  yes(){const f=pend.fn;closeSheet();f()},
  settings(){go({t:'settings'})},resume(){audio();go({t:'live'})},
  start(d){audio();if(S.cur)return ask('Workout in progress',`Resume ${esc(S.cur.name)} or finish it before starting another.`,'Resume',()=>go({t:'live'}));start(d.id)},
  startDay(d){
    audio();if(S.cur)return A.start({});const p=S.programs.find(x=>x.id===d.id),w=p?.weeks.find(w=>w.days.some(x=>x.id===d.day));if(w)startDay(p,w,w.days.find(x=>x.id===d.day));
  },
  program(d){go({t:'program',id:d.id})},week(d){go({t:'week',id:d.id+'/'+d.n})},
  day(d){go({t:'day',id:d.id})},editProgram(d){go({t:'progEdit',id:d.id})},
  newPlan(){sheet(()=>`<h2>What do you want to add?</h2><p class="m">Claude can also make either one for you.</p>${list(`<button class="it" data-a="newProgram"><span class="sp"><b>Program</b><span class="m">Weeks of training, with a start and an end</span></span>${svg('go')}</button><button class="it" data-a="newRoutine"><span class="sp"><b>Routine</b><span class="m">One workout you can repeat any time</span></span>${svg('go')}</button>`,'gap')}`)},
  newProgram(){closeSheet();const now=program(),p={id:uid(),name:'New program',about:'',on:!now,at:now?0:Date.now(),skip:[],weeks:[{focus:'',easy:false,days:[{id:'d1',name:'Day 1',items:[]}]}]};S.programs.push(p);save();go({t:'program',id:p.id})},
  addWeek(){const p=S.programs.find(x=>x.id===top().id),id=dayId(p),l=p.weeks.at(-1);p.weeks.push({focus:'',easy:false,days:structuredClone(l?.days||[]).map(d=>({...d,id:id()}))});save();render();toast(`Week ${p.weeks.length} added`)},
  delWeek(){const{p,w}=here();removable(p.weeks,w,'Week deleted');back()},
  easyWeek(){const{w}=here();w.easy=!w.easy;save();keep()},
  addDay(){const{p,w}=here(),d={id:dayId(p)(),name:`Day ${w.days.length+1}`,items:[]};w.days.push(d);save();go({t:'day',id:p.id+'/'+d.id})},
  delDay(){const p=S.programs.find(x=>x.id===top().id.split('/')[0]),d=routine(),w=p.weeks.find(w=>w.days.includes(d));removable(w.days,d,'Day deleted');back()},
  copyDay(){
    const p=S.programs.find(x=>x.id===top().id.split('/')[0]),d=routine(),i=p.weeks.findIndex(w=>w.days.includes(d)),k=p.weeks[i].days.indexOf(d),st=programState(p,S.sessions);let n=0;const old=structuredClone(p.weeks);
    p.weeks.forEach((w,j)=>{const to=st.weeks[j].days[k];if(j>i&&to&&!to.session){w.days[k]={...structuredClone(d),id:to.id};n++}});
    if(!n)return toast('No later week has this day.');save();render();toast(`Copied to ${plural(n,'week')}`,()=>{const q=S.programs.find(x=>x.id===p.id);if(q)q.weeks=old;save();render()});
  },
  skipDay(d){const p=S.programs.find(x=>x.id===d.id);p.skip.push(d.day);save();keep();toast('Day skipped',()=>{const q=S.programs.find(x=>x.id===d.id);if(q)q.skip=q.skip.filter(x=>x!==d.day);save();keep()})},
  endProgram(d){const p=S.programs.find(x=>x.id===d.id);p.on=false;save();keep();toast('Program ended',()=>{const q=S.programs.find(x=>x.id===d.id);if(q)q.on=true;save();keep()})},
  resumeProgram(d){const p=S.programs.find(x=>x.id===d.id);p.on=true;p.at=Date.now();save();keep();toast('This is your program now')},
  delProgram(d){ask('Delete this program?','The workouts you logged with it stay in your history.','Delete program',()=>{removable(S.programs,S.programs.find(x=>x.id===d.id),'Program deleted');back()})},
  exercise(d){ui.metric=null;closeSheet();go({t:'exercise',id:d.id})},session(d){go({t:'session',id:d.id})},routine(d){go({t:'routine',id:d.id})},
  open(d){
    const n=+d.i,dir=n>S.cur.i?1:-1;S.cur.i=n;save();render();scrollTo(0,0);
    if(!calm())$('.stage')?.animate([{opacity:0,transform:`translateX(${dir*28}px)`},{opacity:1,transform:'none'}],{duration:260,easing:EASE_OUT});
  },
  rmSet(d){const E=entry();removable(E.sets,E.sets[d.j],'Set removed');render()},
  rmSession(d){removable(S.sessions,S.sessions.find(x=>x.id===d.id),'Session deleted');render()},
  check(d){
    audio();const E=entry(),s=E.sets[d.j];
    if(!s.d&&s.w===null)return A.editSet(d,null,true);
    s.d=!s.d;ui.ask=null;if(!s.d){delete s.rir;skipped.delete(E)}
    const more=S.cur.entries.some(e=>e.sets.some(x=>!x.d));
    S.cur.rest=s.d&&more&&E.target.rest?{end:Date.now()+E.target.rest*1000,len:E.target.rest}:null;save();render();
    if(s.d){clearAsk(+d.j);tapFeel();const el=document.querySelectorAll('.sets .ok')[d.j];if(el&&!calm())el.animate([{transform:'scale(.8)'},{transform:'scale(1.12)',offset:.45},{transform:'none'}],{duration:320,easing:EASE_OUT})}
  },
  editSet(d,_,then){
    const E=entry(),j=+d.j,s=E.sets[j],e=ex(E.ex);if(d.k!=null)return A.editDrop(s,+d.k,e);
    setSheet(s,e,setName(E,j),v=>{const w0=s.w,put=x=>{x.w=v.w;if(x.drops&&v.w!==w0)redrop(x,e)};s.r=v.r;put(s);E.sets.forEach((x,k)=>{if(k>j&&!x.d&&x.w===w0&&warmSet(E,x)===warmSet(E,s))put(x)});save();render();if(then&&s.w!==null)A.check(d)},E.sets.length>1?()=>removable(E.sets,s,'Set removed'):null);
  },
  editDrop(s,k,e){const x=s.drops[k];setSheet(x,e,'Drop set, after lowering the weight',v=>{x.r=v.r;x.w=v.w;save();render()},s.drops.length>1?()=>removable(s.drops,x,'Part removed'):null)},
  setKind(d){const E=entry(),j=+d.j,e=ex(E.ex);sheet(()=>{const s=entry().sets[j];return`<h2>${setName(entry(),j)}</h2><div class="gap"></div>${kindPicker(e,warmSet(E,s)?{t:'w'}:planOf(s))}<button class="cta" style="margin-top:22px" data-a="close">Done</button>`});pend={set:p=>changeKind(E,j,p),get:()=>warmSet(E,E.sets[j])?{t:'w'}:planOf(E.sets[j])}},
  setRir(d){const E=entry(),s=E.sets[d.j];if(!s.d||s.t)return A.setKind(d);ui.ask={E,j:+d.j};render();clearAsk(+d.j)},
  left(d){const E=entry(),j=askAt();if(j<0)return;E.sets[j].rir=+d.v;ui.ask=null;tapFeel();save();render()},
  leftSkip(){if(!ui.ask)skipped.add(entry());ui.ask=null;render()},
  kind(d){const p=pend.get();if((p.t||'')===d.t)return;pend.set(d.t?{t:d.t}:{});if(pend.draw)pend.draw();else resheet()},
  kindRir(d){const p=pend.get();pend.set(p.rir===+d.v?{}:{rir:+d.v});pend.draw?pend.draw():resheet()},
  kindDrops(d){pend.set({t:'d',drops:+d.v});pend.draw?pend.draw():resheet()},
  pickSet(d){pend.k=+d.k;pend.draw()},moreSets(d){const L=pend.plan;if(+d.v>0){if(L.length<20)L.push({...L.at(-1)});pend.k=L.length-1}else if(L.length>1){L.splice(pend.k,1);pend.k=Math.min(pend.k,L.length-1)}pend.draw()},
  editOld(d){
    const s=S.sessions.find(x=>x.id===d.id),E=s.entries[d.i],x=E.sets[d.j];if(d.k!=null)return A.editDrop(x,+d.k,ex(E.ex));
    setSheet(x,ex(E.ex),setName(E,+d.j),v=>{x.r=v.r;x.w=v.w;save();render()},E.sets.length>1?()=>removable(E.sets,x,'Set removed'):null);
  },
  bump(d){const k=d.k,by=k==='r'||k==='min'||k==='max'?pend.inc||1:k==='rest'?15:S.step;pend[k]=Math.max(k==='min'||k==='max'?1:0,(pend[k]||0)+by*d.v);const n=$('#p-'+k);n.value=kg(pend[k]);if(!calm())n.animate([{transform:`translateY(${d.v>0?10:-10}px)`,opacity:.35},{transform:'none',opacity:1}],{duration:150,easing:EASE_OUT})},
  bell(d){pend.w=+d.k;document.querySelectorAll('#sheet .bell').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===d.k))},
  moreBells(){closeSheet();A.bells()},
  saveSet(){const p=pend;if(loaded(p.eq)&&!['kb','other'].includes(p.eq)&&!(p.w>0))return toast('Enter the weight first.');closeSheet();p.onSave({r:Math.round(p.r),w:loaded(p.eq)?p.w||0:0})},
  delSet(){const f=pend.onDel;closeSheet();f();render()},
  addSet(){const E=entry(),{rir,...l}=structuredClone(E.sets.at(-1));E.sets.push({...l,d:false});save();render()},
  rest(d){if(+d.k&&S.cur.rest){S.cur.rest.end+=15000;S.cur.rest.len=(S.cur.rest.len||0)+15}else S.cur.rest=null;save();tick()},
  watch(){if(!navigator.onLine)return toast('Videos need an internet connection.');ui.vid=entry().ex;render();scrollTo(0,0)},
  unwatch(){ui.vid=null;keep()},cues(){ui.cues=!ui.cues;keep()},
  swap(){picker('Swap exercise','swapTo')},
  swapTo(d){const E=entry(),same=ex(d.id).u===ex(E.ex).u&&ex(d.id).eq!=='stretch',n=makeEntry(same?{...tidy({...E.target,sets:E.sets.length,plan:E.sets.map(s=>{const p=planOf(s);return p.t==='d'&&!loaded(ex(d.id).eq)?{t:'f'}:p})}),kg:null,ex:d.id,note:''}:defaultT(d.id,E.target.warm));closeSheet();if(E.sets.some(s=>s.d)){S.cur.entries.splice(S.cur.i+1,0,n);E.sets=E.sets.filter(s=>s.d);S.cur.i++}else S.cur.entries[S.cur.i]=n;save();render();scrollTo(0,0)},
  addLive(d){picker(d.warm?'Add warm-up':'Add exercise','addLiveTo',d.warm)},
  addLiveTo(d){const w=ui.warm||ex(d.id).warm;closeSheet();S.cur.i=place(S.cur.entries,makeEntry(defaultT(d.id,w)),w);save();render();scrollTo(0,0)},
  finish(){
    const all=S.cur.entries.flatMap(e=>e.sets),left=all.filter(s=>!s.d).length;
    if(left===all.length)return ask('Nothing logged yet','Check off at least one set to save this workout, or discard it.','Discard workout',A.drop);
    left?ask('Finish now?',`${plural(left,'set')} not checked off. ${left===1?'It':'They'} will not be saved.`,'Finish workout',finish):finish();
  },
  discard(){ask('Discard this workout?','The sets you logged today will be lost.','Discard workout',A.drop)},
  drop(){S.cur=null;save();back()},
  allHist(){ui.all=true;render()},metric(d){ui.metric=d.k;const y=scrollY;render();scrollTo(0,y)},
  level(d){ui.all=false;go({t:'level'+d.id})},oldLevel(d){go({t:'levelProgram',id:d.id})},levelBy(d){ui.level=d.k;const y=scrollY;render();scrollTo(0,y)},
  delSession(d){const s=S.sessions.find(x=>x.id===d.id);removable(S.sessions,s,'Session deleted');back()},
  newRoutine(){closeSheet();const r={id:uid(),name:'New routine',on:false,items:[]};S.routines.push(r);save();go({t:'routine',id:r.id})},
  rot(){const r=routine();r.on=!r.on;save();render()},
  dupRoutine(){const r=structuredClone(routine());r.id=uid();r.name+=' copy';r.on=false;S.routines.push(r);save();top().id=r.id;render();scrollTo(0,0);toast('Routine duplicated')},
  delRoutine(){removable(S.routines,routine(),'Routine deleted');back()},
  warmOld(d){const E=S.sessions.find(x=>x.id===d.id).entries[d.i];if(isWarm(E)){delete E.target.warm;for(const s of E.sets)if(s.t==='w')delete s.t}else E.target.warm=true;save();keep()},
  dWarm(){draft.warm=!draft.warm;keep()},
  addItem(d){picker(d.warm?'Add warm-up':'Add exercise','addItemTo',d.warm)},
  addItemTo(d){const r=routine(),w=ui.warm||ex(d.id).warm;place(r.items,defaultT(d.id,w),w);save();closeSheet();render();toast(`${ex(d.id).name} added${w?' as a warm-up':''}`)},
  delItem(d){const r=routine();removable(r.items,r.items[d.k],'Exercise removed');render()},
  item(d){
    const it=routine().items[d.k],e=ex(it.ex);
    sheet(()=>`<h2>${esc(e.name)}</h2><h3 style="margin-top:18px">Sets</h3><div id="pset"></div><div style="height:26px"></div>${stepper(`Lowest ${word(e)}${e.side?' per side':''}`,'min',it.min,1)}${stepper(`Highest ${word(e)}${e.side?' per side':''}`,'max',it.max,1)}${stepper('Rest, in seconds','rest',it.rest,1)}${top().t==='day'&&loaded(e.eq)?stepper('Weight in kg. Empty lets the app choose','kg',it.kg??null,1):''}<label class="field" style="margin:0 0 20px">Note<input id="inote" data-p="note" value="${esc(it.note)}" autocomplete="off"></label><button class="cta" data-a="saveItem">Save</button>`);
    pend={plan:specs(it).map(p=>({...p})),k:0,min:it.min,max:it.max,rest:it.rest,kg:it.kg??null,note:it.note,inc:inc(e),it,get:()=>pend.plan[pend.k],set:p=>pend.plan[pend.k]=p,draw(){
      const M=marks({sets:pend.plan});$('#pset').innerHTML=`<div class="row wrap picks">${M.map(([t,m],k)=>`<button class="ty n ${t}" data-a="pickSet" data-k="${k}" aria-pressed="${k===pend.k}" aria-label="Set ${k+1}, ${t?KIND[t][1]:'Normal'}">${m}</button>`).join('')}<button class="ic" data-a="moreSets" data-v="1" aria-label="Add set">${svg('plus')}</button>${M.length>1?`<button class="ic" data-a="moreSets" data-v="-1" aria-label="Remove the chosen set">${svg('minus')}</button>`:''}</div><div class="gap"></div>${kindPicker(e,pend.get())}`;
    }};pend.draw();
  },
  saveItem(){const{it,plan,min,max,rest,note,kg:w}=pend;for(const k of['warm','rir','plan','kg'])delete it[k];Object.assign(it,tidy({sets:plan.length,plan,...(w?{kg:w}:{}),min:Math.max(1,Math.round(Math.min(min,max))||1),max:Math.max(1,Math.round(Math.max(min,max))||1),rest:Math.max(0,Math.round(rest)||0),note}));save();closeSheet();render()},
  eq(d){filter('eq',d.k)},mus(d){filter('mus',d.k)},
  rest_(){ui.rest=true;const y=scrollY,p=$('#sheet .body'),t=p?.scrollTop;lists();if(p)p.scrollTop=t;else scrollTo(0,y)},
  more(){const el=$('#plist')||$('#list'),a=$('#plist')?pickA:'exercise',from=ui.n;ui.n+=PAGE;el.querySelector('.more')?.remove();el.insertAdjacentHTML('beforeend',rows(a,from));watchMore()},
  play(d,el){if(!navigator.onLine)return toast('Videos need an internet connection.');const v=document.createElement('div');v.className='vid';v.innerHTML=`<iframe src="${embed(d.v)}" title="Technique video" ${FRAME}></iframe>`;el.replaceWith(v)},
  newEx(){draft={isNew:true,id:uid(),name:'',eq:'kb',u:'',muscles:[],side:false,url:'',cues:''};go({t:'editEx'})},
  editEx(d){const e=ex(d.id);draft={...e,muscles:[...e.muscles],url:e.video?`https://youtu.be/${e.video}`:'',cues:e.cues.join('\n')};go({t:'editEx'})},
  dEq(d){draft.eq=d.k;if(d.k==='cardio')draft.u='m';keep()},dMus(d){const m=draft.muscles,i=m.indexOf(d.k);i<0?m.push(d.k):m.splice(i,1);keep()},dSide(d){draft.side=!!d.k;keep()},dUnit(d){draft.u=d.k;keep()},
  saveEx(){
    const d=draft,url=d.url.trim(),m=url.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})(?![\w-])/),video=m?m[1]:'';
    if(!d.name.trim())return toast('Give the exercise a name.');
    if(!d.muscles.length)return toast('Pick at least one body part.');
    if(url&&!video)return toast('That does not look like a YouTube link.');
    S.custom[d.id]={id:d.id,name:d.name.trim(),eq:d.eq,u:d.u||'',muscles:d.muscles,side:d.side,video,channel:video&&video===d.video?d.channel:'',cues:d.cues.split('\n').map(s=>s.trim()).filter(Boolean),...(d.warm?{warm:true}:{}),...(S.custom[d.id]?.fine&&String(groups(d.fine).sort())===String([...d.muscles].sort())?{fine:d.fine}:{})};save();back();toast('Exercise saved');
  },
  delEx(){const id=draft.id;if(S.routines.some(r=>r.items.some(i=>i.ex===id)))return toast('Remove it from your routines first.');S.hidden.push(id);save();stack.splice(-2,1);scrolls.splice(-1,1);back();toast('Exercise removed. Its history stays.',()=>{S.hidden=S.hidden.filter(x=>x!==id);save();render()})},
  signin(){ui.auth={email:ui.auth?.email||''};go({t:'signin'})},assistant(){ui.changes=null;go({t:'assistant'});loadChanges();sync()},syncNow(){sync()},
  async sendCode(){
    const f=ui.auth,email=(f.email||'').trim();if(!/^\S+@\S+\.\S+$/.test(email))return toast('Check your email address.');
    if(!navigator.onLine)return toast('You need an internet connection to sign in.');
    f.busy=true;keep();
    try{const{error}=await(await cloud()).auth.signInWithOtp({email,options:{shouldCreateUser:true,emailRedirectTo:new URL('./',location.href.split('#')[0]).href}});f.busy=false;if(error)throw error;f.email=email;f.sent=true;f.code='';keep();$('#code')?.focus()}
    catch(e){f.busy=false;keep();toast(e.status===429?'Too many emails requested. Wait a while and try again.':'The email could not be sent. Try again.')}
  },
  haveCode(){ui.auth.sent=true;ui.auth.code='';keep();$('#code')?.focus()},
  async copyLink(){try{await navigator.clipboard.writeText(ui.link);toast('Copied. Paste it in the app.')}catch{toast('It could not be copied. Try again.')}},
  useHere(){ui.auth={email:'',code:ui.link};A.verify()},
  otherEmail(){ui.auth={email:ui.auth.email};keep()},
  async verify(){
    const f=ui.auth,p=proof(f.email,f.code);if(!p)return toast(f.email?'Enter the full code, or paste what you copied.':'Paste what you copied. To use a code, enter your email first.');
    f.busy=true;keep();
    try{
      const{data,error}=await enter(await cloud(),p);f.busy=false;if(error)throw error;
      if(shadow?.owner&&shadow.owner!==data.user.id){await sb.auth.signOut({scope:'local'});user=null;ui.auth={};keep();return toast('This phone has the log of another account. Sign in with that one, or erase it in Settings.')}
      user=data.user;ui.auth=null;back();toast('You are signed in.');setTimeout(sync,300);
    }catch{f.busy=false;keep();toast('That did not work. Codes and links can be used once. Ask for a new one.')}
  },
  signOut(){
    if(S.cur)return toast('Finish or discard your workout first.');
    ask('Sign out?','Your log stays in your account and is removed from this phone.','Sign out',async()=>{
      await sync();if(syncState!=='ok'||pending(S,shadow).length)return toast('Some changes are not saved online yet. Try again with internet.');
      await sb.auth.signOut({scope:'local'});user=null;wipePhone();render();toast('You are signed out.')});
  },
  delAccount(){ask('Delete your account?','This deletes your account and everything saved online. Your log stays on this phone. It cannot be undone.','Delete account',async()=>{
    const{error}=await sb.rpc('delete_account');if(error)return toast('The account could not be deleted. Try again.');
    await sb.auth.signOut({scope:'local'}).catch(()=>{});user=null;shadow=null;localStorage.removeItem(SYNC);render();toast('Your account was deleted.')})},
  async copyUrl(){try{await navigator.clipboard.writeText(CLOUD.url+'/functions/v1/mcp');toast('Address copied.')}catch{toast('Press and hold the address to copy it.')}},
  forget(d){const m=S.memories[d.id];delete S.memories[d.id];save();keep();toast('Forgotten',()=>{S.memories[d.id]=m;save();keep()})},
  async undoChange(d){
    const{data,error}=await sb.rpc('undo_change',{p_id:+d.id});
    toast(error?'It could not be undone. Try again.':{ok:'Undone.',changed:'It was edited after this change, so it cannot be undone.',used:'This exercise is already in a routine, program or workout, so it was kept.',gone:'It was already undone.'}[data]);
    if(!error){await sync();loadChanges()}
  },
  bells(){sheet(()=>`<h2>Kettlebells you own</h2><p class="m">In kg. The app and Claude only use these.</p><div class="bells own">${[...new Set([...BELLS,...S.bells])].sort((a,b)=>a-b).map(b=>`<button class="bell n" style="${cvar(b)}" data-a="own" data-k="${b}" aria-pressed="${S.bells.includes(b)}" aria-label="${b} kilos">${b}</button>`).join('')}</div><button class="cta" data-a="close">Done</button>`)},
  own(d,el){const b=+d.k,i=S.bells.indexOf(b);if(i<0)S.bells.push(b);else if(S.bells.length>1)S.bells.splice(i,1);else return toast('Keep at least one.');S.bells.sort((a,b)=>a-b);save();el.setAttribute('aria-pressed',i<0);keep()},
  setN(d){S[d.k]=+d.v;save();keep()},
  soundT(){S.sound=!S.sound;save();audio();if(S.sound)beep();keep()},
  async export(){
    const d=new Date(),name=`workout-log-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`,f=new File([JSON.stringify({...S,cur:null})],name,{type:'application/json'});
    try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}S.backup=Date.now();save();render()}
    catch(e){if(e.name!=='AbortError')toast('The backup could not be saved.')}
  },
  import(){$('#file').click()},
  erase(){ask('Erase everything?',`This deletes your routines, exercises and full history from this phone${user?' and from your account':''}. It cannot be undone.`,'Erase everything',()=>{if(!user)shadow=null,localStorage.removeItem(SYNC);S=fresh();save();back();toast('Everything was erased.')})}
};
const keep=()=>{const y=scrollY;render();scrollTo(0,y)};
const lists=()=>{if($('#plist'))$('#plist').innerHTML=libList(pickA);else if($('#list'))$('#list').innerHTML=libList();watchMore()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset,b)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&sheetFn)closeSheet();
  if(e.target.matches?.('.grab')&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();const l=routine().items,k=+e.target.closest('[data-row]').dataset.k,n=k+(e.key==='ArrowUp'?-1:1);if(n<0||n>=l.length)return;[l[k],l[n]]=[l[n],l[k]];save();keep();document.querySelectorAll('.grab')[n].focus()}
});
document.addEventListener('input',e=>{
  const t=e.target,d=t.dataset;
  if(t.id==='q'||t.id==='pq'){ui.q=t.value;ui.n=PAGE;lists()}
  else if(d.auth)ui.auth[d.auth]=t.value;
  else if(d.d)draft[d.d]=t.value;
  else if(d.p&&pend)pend[d.p]=d.p==='note'?t.value:t.value.trim()===''?(['w','kg'].includes(d.p)?null:0):Math.max(0,num(t.value.replace(',','.'),pend[d.p]));
  else if(d.note){S.sessions.find(s=>s.id===d.note).note=t.value;save()}
  else if(d.enote){S.cur.entries[d.enote].note=t.value;save()}
  else if(d.onote){S.sessions.find(s=>s.id===d.id).entries[d.onote].note=t.value;save()}
  else if(d.wfocus){here().w.focus=t.value;save()}
  else if(d.prog){S.programs.find(x=>x.id===d.id)[d.prog]=t.value;save()}
  else if(d.rname){routine().name=t.value;save();$('h1').textContent=$('.nt').textContent=t.value||'Untitled'}
});
document.addEventListener('focusin',e=>{if(e.target.matches('.big input'))e.target.select()});
document.addEventListener('change',async e=>{
  if(e.target.id!=='file'||!e.target.files[0])return;
  try{const n=clean(JSON.parse(await e.target.files[0].text()));ask('Replace your data?',`The backup has ${plural(n.sessions.length,'session')} and ${plural(n.routines.length,'routine')}. It replaces what is on this phone.`,'Import backup',()=>{S=n;S.cur=null;brokenData=false;save();render();toast('Backup imported.')})}
  catch{toast('That file is not a valid backup.')}
  e.target.value='';
});
// Drag to reorder exercises in a routine. The others slide out of the way.
document.addEventListener('pointerdown',e=>{
  const g=e.target.closest('.grab');if(!g)return;
  const row=g.closest('[data-row]'),box=row.parentNode;let y=e.clientY,dy=0;g.setPointerCapture(e.pointerId);row.classList.add('drag');tapFeel();
  const slide=(el,from)=>{if(!calm())el.animate([{transform:`translateY(${from}px)`},{transform:'none'}],{duration:200,easing:EASE_OUT})};
  const move=m=>{
    dy=m.clientY-y;const p=row.previousElementSibling,n=row.nextElementSibling,H=row.offsetHeight;
    if(p&&dy<-p.offsetHeight/2){y-=p.offsetHeight;box.insertBefore(p,row.nextSibling);slide(p,-H)}
    else if(n&&dy>n.offsetHeight/2){y+=n.offsetHeight;box.insertBefore(n,row);slide(n,H)}
    dy=m.clientY-y;if(!row.previousElementSibling&&dy<0||!row.nextElementSibling&&dy>0)dy=rubber(dy,H*2);
    row.style.transform=`translateY(${dy}px)`;
  };
  const end=()=>{
    g.removeEventListener('pointermove',move);const r=routine(),l=[...box.children].map(x=>r.items[x.dataset.k]);
    const drop=()=>{row.classList.remove('drag');row.style.transform='';keep()};
    [...box.children].forEach((x,k)=>x.dataset.k=k);r.items=l;save();
    calm()||!dy?drop():spring({from:dy,to:0,response:.25,step:v=>row.style.transform=`translateY(${v}px)`,done:drop});
  };
  g.addEventListener('pointermove',move);g.addEventListener('pointerup',end,{once:true});g.addEventListener('pointercancel',end,{once:true});
});
document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary)return;const t=e.target,row=t.closest('[data-swipe]'),b=t.closest('[data-a=bump]'),pill=t.closest('#toast');
  if(b){ // Hold plus or minus to keep going.
    let n=0;const go=()=>{n++;A.bump(b.dataset);id=setTimeout(go,n>12?45:90)};let id=setTimeout(go,420);
    const stop=()=>{clearTimeout(id);if(n)muteClick();for(const x of['pointerup','pointercancel','pointerleave'])b.removeEventListener(x,stop)};
    for(const x of['pointerup','pointercancel','pointerleave'])b.addEventListener(x,stop);
  }else if(pill)follow(e,pill,{axis:'y',move:d=>pill.style.transform=`translateY(${d<0?rubber(d,60):d}px)`,end:v=>{const y=new DOMMatrix(getComputedStyle(pill).transform).m42;pill.style.transform='';if(y+glide(v)>30)pill.classList.remove('on')}});
  else if(row&&!t.closest('.grab'))swipeRow(e,row,()=>A[row.dataset.swipe]({...row.dataset}));
  else if(t.closest('.nav.live')&&!document.body.classList.contains('watching'))pullDown(e,t.closest('.nav'));
});
// Pull the workout down by its top bar to put it away. The screen it came from waits behind it.
function pullDown(e,nav){
  const page=$('#app');let g=null,y=0,H=innerHeight,anims=null;
  const set=v=>{y=v;const p=clamp(v/H,0,1);page.style.transform=v?`translate3d(0,${v}px,0)`:'';g.style.transform=`scale(${.93+.07*p})`;g.style.opacity=.4+.6*p};
  const clear=()=>{g?.remove();g=null;page.style.cssText='';document.body.classList.remove('pulling')};
  follow(e,nav,{axis:'y',start:d=>{
    if(d<0||calm())return false;endPage?.();
    g=document.createElement('div');g.className='ghost';g.inert=true;const under=stack.at(-2),c=document.createElement('main');c.className='page';c.innerHTML=under?V[under.t](under):V[tab]();c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
    g.append(c);page.after(g);g.scrollTop=scrolls.at(-1)||0;page.style.zIndex=2;g.style.zIndex=1;page.style.boxShadow='0 0 0 100vmax var(--bg)';document.body.classList.add('pulling');set(0);
  },move:d=>set(d<0?rubber(d,H):d),end:(v,cancel)=>{
    if(!cancel&&y+glide(v)>H*.45)spring({from:y,to:H,v:Math.max(0,v),response:.3,step:set,done:()=>{quiet=true;addEventListener('popstate',()=>clear(),{once:true});back()}});
    else spring({from:y,to:0,v,damping:.9,response:.32,step:set,done:clear});
  }});
}
addEventListener('storage',e=>{if(e.key===KEY){try{S=load();closeSheet();render()}catch{}}});
if('serviceWorker'in navigator&&location.protocol!=='file:'){
  // Load a new release at once, unless the person is in the middle of something.
  if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!sheetFn&&!$('#email')?.value&&!ui.auth?.sent&&stack.every(v=>v.t==='settings'||v.t==='signin'))location.reload()});
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}
render();resume();setTimeout(()=>document.body.classList.remove('boot'),1400);
if(CLOUD&&/[#&]access_token=/.test(location.hash)){ui.link=location.hash.slice(1);window.history.replaceState(window.history.state,'',location.pathname);go({t:'link'})}
else if(/[#&]error_code=/.test(location.hash)){window.history.replaceState(window.history.state,'',location.pathname);toast('That link was already used or expired. Ask for a new one.')}
}
