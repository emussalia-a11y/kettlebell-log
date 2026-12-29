// Pure training rules. No DOM here, so they can be tested with node.
const BELLS=[4,6,8,12,16,20,24,28,32,36,40,48], DAY=864e5;
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const weekStart=t=>{const d=new Date(dayStart(t));d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getTime()};
const weekNo=(start,now)=>start?Math.floor(Math.round((dayStart(now)-dayStart(start))/DAY)/7)+1:1;
const logs=(sessions,ex)=>sessions.flatMap(s=>s.entries.filter(e=>e.ex===ex&&e.sets.some(x=>x.d)).map(e=>({s,e,sets:e.sets.filter(x=>x.d)}))).sort((a,b)=>a.s.t0-b.s.t0);

// Today's version of a routine item: 2 sets in weeks 1-2, deadlifts until the hinge is solid.
function plan(item,adapt,hinge){
  if(item.hinge&&!hinge)return{ex:'kb-deadlift',sets:3,min:10,max:10,rest:120,note:'In place of swings until your hinge is solid'};
  const{hinge:_,...r}=item;
  return{...r,sets:adapt?Math.min(2,item.sets):item.sets};
}

// Double progression: add reps until every set reaches the top of the range, then add weight.
// Bodyweight, bands, cardio and stretches are logged without a weight.
const loaded=eq=>!['body','band','cardio','stretch'].includes(eq);
function suggest(eq,t,last,bells,step,inc=1){
  const fill=f=>Array.from({length:t.sets},(_,i)=>f(i));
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
  for(const ex of new Set(s.entries.map(e=>e.ex))){
    const sets=s.entries.filter(e=>e.ex===ex).flatMap(e=>e.sets.filter(x=>x.d)),old=logs(prior,ex).flatMap(h=>h.sets);
    if(!sets.length||!old.length)continue;
    const b=best(sets),o=best(old);
    if(b.w>o.w)out.push({ex,w:b.w,r:b.r,kind:'weight'});
    else{const same=old.filter(x=>(x.w||0)>=b.w).map(x=>x.r);if(b.r>Math.max(...same))out.push({ex,w:b.w,r:b.r,kind:'reps'})}
  }
  return out;
}
function nextRoutine(routines,sessions){
  const on=routines.filter(r=>r.on&&r.items.length);
  if(!on.length)return routines.find(r=>r.items.length)||null;
  const last=[...sessions].sort((a,b)=>b.t0-a.t0).find(s=>on.some(r=>r.id===s.rid));
  return last?on[(on.findIndex(r=>r.id===last.rid)+1)%on.length]:on[0];
}
if(typeof module!=='undefined')module.exports={loaded,plan,suggest,records,nextRoutine,weekNo,weekStart,logs,best};
