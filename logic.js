// Pure training rules. No DOM here, so they can be tested with node.
const BELLS=[4,6,8,12,16,20,24,28,32,36,40,48], DAY=864e5;
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const weekStart=t=>{const d=new Date(dayStart(t));d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getTime()};
const weekNo=(start,now)=>start?Math.floor(Math.round((dayStart(now)-dayStart(start))/DAY)/7)+1:1;
// Warm-ups are logged but never count as progress, so they are left out unless asked for.
const isWarm=e=>!!e.target?.warm,work=s=>s.entries.filter(e=>!isWarm(e));
const logs=(sessions,ex,warm=false)=>sessions.flatMap(s=>s.entries.filter(e=>e.ex===ex&&isWarm(e)===warm&&e.sets.some(x=>x.d)).map(e=>({s,e,sets:e.sets.filter(x=>x.d)}))).sort((a,b)=>a.s.t0-b.s.t0);

// Older routines could hold swings that showed as deadlifts until a setting was turned on. Now they say what they are.
const settle=(i,swings)=>{if(!i.hinge)return i;const{hinge:_,...r}=i;return swings?r:{ex:'kb-deadlift',sets:3,min:10,max:10,rest:120,note:''}};

// Double progression: add reps until every set reaches the top of the range, then add weight.
// Bodyweight, bands, cardio and stretches are logged without a weight.
const loaded=eq=>!['body','band','cardio','stretch'].includes(eq);
function suggest(eq,t,last,bells,step,inc=1){
  const fill=f=>Array.from({length:t.sets},(_,i)=>f(i)),fit=r=>Math.max(t.min,Math.min(t.max,r));
  // A warm-up repeats what was done in the last one. It never asks for more.
  if(t.warm){const L=last?.sets||[];return{w:!loaded(eq)?0:t.kg??(L.length?Math.max(...L.map(s=>s.w||0)):eq==='kb'?bells[0]??12:null),reps:fill(i=>L.length?fit((L[i]??L.at(-1)).r):t.min),kind:'warm'}}
  // A program can fix the weight, or ask for an easier week that repeats the last one.
  if(t.kg!=null&&loaded(eq)){const L=last?.sets||[],same=L.length&&Math.max(...L.map(s=>s.w||0))===t.kg;return{w:t.kg,reps:fill(i=>same?fit((L[i]??L.at(-1)).r+(t.easy?0:inc)):t.min),kind:'plan'}}
  if(t.easy&&last)return{w:Math.max(...last.sets.map(s=>s.w||0)),reps:fill(i=>fit((last.sets[i]??last.sets.at(-1)).r)),kind:'easy'};
  if(!last)return{w:eq==='kb'?bells[0]??12:loaded(eq)?null:0,reps:fill(()=>t.min),kind:'first'};
  const S=last.sets,w=Math.max(...S.map(s=>s.w||0));
  const top=S.length>=Math.min(t.sets,last.e.target.sets)&&S.every(s=>(s.w||0)===w&&s.r>=t.max);
  if(top){
    if(loaded(eq)&&eq!=='kb'&&w>0)return{w:w+step,reps:fill(()=>t.min),kind:'up',from:w};
    const next=eq==='kb'&&bells.find(b=>b>w);
    if(next)return{w:next,reps:fill(()=>t.min),kind:'up',from:w};
    return{w,reps:fill(()=>t.max),kind:'maxed',buy:eq==='kb'?BELLS.find(b=>b>w):null};
  }
  return{w,reps:fill(i=>Math.max(t.min,Math.min(t.max,(S[i]??S[S.length-1]).r+inc))),kind:'reps'};
}
const best=sets=>{const w=Math.max(...sets.map(s=>s.w||0));return{w,r:Math.max(...sets.filter(s=>(s.w||0)===w).map(s=>s.r))}};

// Records set by one session against everything before it. The first session is a baseline, not a record.
function records(sessions,s){
  const prior=sessions.filter(x=>x.t0<s.t0),out=[];
  for(const ex of new Set(work(s).map(e=>e.ex))){
    const sets=work(s).filter(e=>e.ex===ex).flatMap(e=>e.sets.filter(x=>x.d)),old=logs(prior,ex).flatMap(h=>h.sets);
    if(!sets.length||!old.length)continue;
    const b=best(sets),o=best(old);
    if(b.w>o.w)out.push({ex,w:b.w,r:b.r,kind:'weight'});
    else{const same=old.filter(x=>(x.w||0)>=b.w).map(x=>x.r);if(b.r>Math.max(...same))out.push({ex,w:b.w,r:b.r,kind:'reps'})}
  }
  return out;
}
// Easier weeks do not count as the level to build on.
const basis=(sessions,ex,warm=false)=>{const L=logs(sessions,ex,warm);return L.findLast(h=>!h.e.target.easy)||L.at(-1)};

// Programs: weeks of training days. The newest one counts, unless it was ended. A day waits until it is trained or skipped.
const currentProgram=L=>{const p=[...(L||[])].sort((a,b)=>b.at-a.at)[0];return p?.on?p:null};
function programState(p,sessions){
  const by=new Map();for(const s of sessions)if(s.rid===p.id&&s.day)by.set(s.day,s);
  const weeks=p.weeks.map((w,i)=>{const days=w.days.map((d,k)=>({...d,n:k+1,session:by.get(d.id)||null,skipped:!by.has(d.id)&&p.skip.includes(d.id)})),done=days.filter(d=>d.session||d.skipped).length;return{...w,n:i+1,days,done,over:done===days.length}});
  const week=weeks.find(w=>!w.over)||null,day=week?.days.find(d=>!d.session&&!d.skipped)||null,all=weeks.flatMap(w=>w.days);
  return{weeks,week,day,trained:all.filter(d=>d.session).length,done:all.filter(d=>d.session||d.skipped).length,total:all.length,over:!week&&all.length>0};
}
// Day ids are never reused, because workouts and skipped days point to them.
const dayIds=(p,sessions)=>{let n=Math.max(0,...[...p.weeks.flatMap(w=>w.days.map(d=>d.id)),...p.skip,...sessions.filter(s=>s.rid===p.id&&s.day).map(s=>s.day)].map(x=>+x.slice(1)||0));return()=>'d'+ ++n};
const dayPlan=(w,d)=>d.items.map(i=>w.easy&&!i.warm?{...i,easy:true}:{...i});
// Warm-ups go before the rest: a new one lands after the ones already at the start.
const place=(L,x,warm)=>{let i=L.length;if(warm){const k=L.findIndex(y=>!(y.warm||y.target?.warm));if(k>=0)i=k}L.splice(i,0,x);return i};
function nextRoutine(routines,sessions){
  const on=routines.filter(r=>r.on&&r.items.length);
  if(!on.length)return routines.find(r=>r.items.length)||null;
  const last=[...sessions].sort((a,b)=>b.t0-a.t0).find(s=>on.some(r=>r.id===s.rid));
  return last?on[(on.findIndex(r=>r.id===last.rid)+1)%on.length]:on[0];
}
if(typeof module!=='undefined')module.exports={isWarm,work,place,dayIds,basis,currentProgram,programState,dayPlan,loaded,settle,suggest,records,nextRoutine,weekNo,weekStart,logs,best};
