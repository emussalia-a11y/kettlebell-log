// Pure training rules. No DOM here, so they can be tested with node.
const BELLS=[4,6,8,12,16,20,24,28,32,36,40,48], DAY=864e5;
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const weekStart=t=>{const d=new Date(dayStart(t));d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getTime()};
const weekNo=(start,now)=>start?Math.floor(Math.round((dayStart(now)-dayStart(start))/DAY)/7)+1:1;
// Warm-ups are logged but never count as progress, so they are left out unless asked for.
// A whole exercise can be a warm-up (target.warm), or only some of its sets (t 'w').
const isWarm=e=>!!e.target?.warm||Array.isArray(e.sets)&&e.sets.length>0&&e.sets.every(x=>x.t==='w'),warmSet=(e,x)=>isWarm(e)||x.t==='w';
const work=s=>s.entries.filter(e=>!isWarm(e)).map(e=>e.sets.some(x=>x.t==='w')?{...e,sets:e.sets.filter(x=>x.t!=='w')}:e);
const logs=(sessions,ex,warm=false)=>sessions.flatMap(s=>s.entries.filter(e=>e.ex===ex).map(e=>({s,e,sets:e.sets.filter(x=>x.d&&warmSet(e,x)===warm)})).filter(h=>h.sets.length)).sort((a,b)=>a.s.t0-b.s.t0);

// Kinds of sets. t: 'w' warm-up, 'f' to failure, 'd' drop set, none for a normal one. In a plan, rir is the reps to leave in reserve.
// In a logged set, aim is what the plan asked for and rir what the person had left, where 4 means 4 or more. drops are the lighter parts of a drop set.
const parts=x=>[x,...(x.drops||[])];
// target.plan has one item per set, and exists only when the sets are not all alike.
const specs=t=>t.plan&&!t.warm?t.plan:Array.from({length:t.sets},()=>t.warm?{t:'w'}:t.rir!=null?{rir:t.rir}:{});
const straight=t=>specs(t).filter(p=>p.t!=='w'&&p.t!=='d').length;
function tidy({plan,...t}){
  if(!plan?.length||t.warm)return t;
  const{rir,...r}=t,a=plan[0];r.sets=plan.length;
  if(plan.every(p=>p.t==='w'))return{...r,warm:true};
  return plan.every(p=>!p.t&&p.rir===a.rir)?{...r,...(a.rir!=null?{rir:a.rir}:{})}:{...r,plan};
}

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
  if(last){const n=last.sets.filter(s=>s.t!=='d');if(n.length)last={...last,sets:n}} // Drop sets start lighter, so they do not set the level.
  if(!last)return{w:eq==='kb'?bells[0]??12:loaded(eq)?null:0,reps:fill(()=>t.min),kind:'first'};
  const S=last.sets,w=Math.max(...S.map(s=>s.w||0));
  const top=S.length>=Math.min(t.sets,straight(last.e.target)||1)&&S.every(s=>(s.w||0)===w&&s.r>=t.max);
  if(top){
    if(loaded(eq)&&eq!=='kb'&&w>0)return{w:w+step,reps:fill(()=>t.min),kind:'up',from:w};
    const next=eq==='kb'&&bells.find(b=>b>w);
    if(next)return{w:next,reps:fill(()=>t.min),kind:'up',from:w};
    return{w,reps:fill(()=>t.max),kind:'maxed',buy:eq==='kb'?BELLS.find(b=>b>w):null};
  }
  return{w,reps:fill(i=>Math.max(t.min,Math.min(t.max,(S[i]??S[S.length-1]).r+inc))),kind:'reps'};
}
// The next lighter weights for a drop set, about a fifth less each time. On assisted machines, step is negative and lighter means more help.
function lighter(eq,w,bells,step,n){
  const out=[],k=Math.abs(step)||2.5;
  for(let i=0,x=w;i<n;i++){if(x!=null){if(eq==='kb')x=bells.findLast(b=>b<x)??x;else if(step<0)x=Math.max(x+k,Math.round(x*1.2/k)*k);else{const y=Math.min(x-k,Math.round(x*.8/k)*k);if(y>0)x=y}x=+x.toFixed(2)}out.push(x)}
  return out;
}
// The sets of one exercise for today, each with its kind, weight and reps. e is the exercise and t its target.
function fillSets(e,t,sessions,bells,step){
  const st=assisted(e)?-step:step,k=Math.abs(step)||2.5,P=specs(t),last=basis(sessions,t.ex,!!t.warm),s=suggest(e.eq,t.warm?t:{...t,sets:straight(t)||1},last,bells,st,e.u==='s'?5:1);
  if(s.w<0)s.w=0;
  const W=t.plan?basis(sessions,t.ex,true)?.sets||[]:[],D=last?.sets.filter(x=>x.t==='d')||[],n={w:0,d:0,s:0};
  const easyW=s.w==null||!loaded(e.eq)?s.w:e.eq==='kb'?bells.findLast(b=>b<=s.w*.6)??bells[0]??s.w:st<0?s.w:Math.max(k,Math.round(s.w/2/k)*k);
  return{...s,sets:P.map(p=>{
    if(t.warm)return{w:s.w,r:s.reps[n.s++],d:false};
    if(p.t==='w'){const b=W[n.w++]||W.at(-1);return{w:b?b.w:easyW,r:b?b.r:t.max,d:false,t:'w'}}
    if(p.t==='d'){const b=D[n.d++];return{w:s.w,r:b?.r??t.min,d:false,t:'d',drops:lighter(e.eq,s.w,bells,st,p.drops||2).map((w,i)=>({w,r:b?.drops?.[i]?.r??t.min}))}}
    return{w:s.w,r:s.reps[n.s++],d:false,...(p.t?{t:p.t}:p.rir!=null&&!e.u?{aim:p.rir}:{})};
  })};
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
// Progress by levels: program, days, sessions and exercises. The app and the connector share these numbers. ex(id) returns the exercise.
// On assisted machines the weight helps you, so progress means less of it.
const assisted=e=>e.eq==='mach'&&/^assisted/i.test(e.name);
// Total kg counts both sides. It leaves out warm-ups, timed work, assistance and exercises without a weight.
function sessionStats(s,ex){
  let kg=0,sets=0;
  for(const e of work(s)){const x=ex(e.ex),D=e.sets.filter(d=>d.d);sets+=D.length;if(x&&loaded(x.eq)&&!x.u&&!assisted(x))for(const d of D.flatMap(parts))kg+=(d.w||0)*d.r*(x.side?2:1)}
  return{kg,sets,min:Math.max(1,Math.round((s.t1-s.t0)/6e4))};
}
const dayAtOf=(p,id)=>{const i=p?p.weeks.findIndex(w=>w.days.some(d=>d.id===id)):-1;return i<0?null:{week:i+1,day:p.weeks[i].days.findIndex(d=>d.id===id)+1,easy:!!p.weeks[i].easy}};
// The last workout that is fair to compare with: the same day of an earlier week, or the same routine, with at least half of the exercises in common.
function comparable(programs,sessions,s){
  const p=s.day&&programs.find(p=>p.id===s.rid),me=p&&dayAtOf(p,s.day),ids=x=>new Set(work(x).filter(e=>e.sets.some(d=>d.d)).map(e=>e.ex)),mine=ids(s);
  if(s.day&&(!me||me.easy))return null;
  const L=sessions.filter(x=>x.id!==s.id&&x.rid===s.rid&&x.t0<s.t0&&!x.day===!s.day).map(x=>({s:x,at:s.day?dayAtOf(p,x.day):null}))
    .filter(x=>!s.day||x.at&&!x.at.easy&&x.at.day===me.day&&x.at.week<me.week).sort((a,b)=>b.s.t0-a.s.t0);
  return L.find(({s:x})=>{const o=ids(x),n=[...mine].filter(i=>o.has(i)).length;return n&&n*2>=Math.max(o.size,mine.size)})||null;
}
// From the first time to the latest one. Easier weeks are left out, unless there is nothing else. dir: 1 better, 0 same, -1 lower, null with one session.
function change(sessions,id,e){
  const by=new Map();for(const h of logs(sessions,id)){const x=by.get(h.s);x?x.sets.push(...h.sets):by.set(h.s,{t:h.s.t0,easy:!!h.e.target.easy,sets:[...h.sets]})}
  const A=[...by.values()],N=A.filter(x=>!x.easy),L=N.length?N:A;if(!L.length)return null;
  const down=assisted(e),top=x=>{if(!down)return best(x.sets);const w=Math.min(...x.sets.map(s=>s.w||0));return{w,r:Math.max(...x.sets.filter(s=>(s.w||0)===w).map(s=>s.r))}};
  const first=top(L[0]),now=top(L.at(-1)),dw=now.w-first.w,dr=now.r-first.r;
  return{id,first,now,dw,dr,times:A.length,last:A.at(-1).t,dir:L.length<2?null:Math.sign(dw?down?-dw:dw:dr)};
}
// Every exercise done, the ones that improved first.
const changes=(sessions,ex)=>[...new Set(sessions.flatMap(s=>work(s).map(e=>e.ex)))].map(id=>change(sessions,id,ex(id)||{eq:'body',name:''})).filter(Boolean).sort((a,b)=>(b.dir??-2)-(a.dir??-2)||b.last-a.last);
// The last n weeks, from Monday, with the days trained. It starts at the first workout. local moves a time to the person's time zone.
function trainedWeeks(sessions,now,n,local=t=>t){
  const D=new Set(sessions.map(s=>dayStart(local(s.t0)))),first=D.size?weekStart(Math.min(...D)):Infinity,out=[];
  for(let k=n-1;k>=0;k--){const d=new Date(weekStart(local(now)));d.setDate(d.getDate()-7*k);if(d.getTime()<first)continue;
    out.push({start:d.getTime(),days:Array.from({length:7},(_,i)=>{const x=new Date(d);x.setDate(x.getDate()+i);return D.has(x.getTime())})})}
  return out;
}
if(typeof module!=='undefined')module.exports={warmSet,parts,specs,tidy,lighter,fillSets,isWarm,work,place,dayIds,basis,currentProgram,programState,dayPlan,loaded,settle,suggest,records,nextRoutine,weekNo,weekStart,logs,best,assisted,sessionStats,dayAtOf,comparable,change,changes,trainedWeeks};
