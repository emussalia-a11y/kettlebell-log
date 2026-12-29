// Keeps the phone and the account in step, one routine or session at a time. No DOM or network here, so node can test it.
const SETTINGS=['bells','start','adaptOff','hinge','step','goal','hidden'];
// The database reorders keys, so rows are compared with their keys sorted.
const canon=x=>Array.isArray(x)?`[${x.map(canon)}]`:x&&typeof x==='object'?`{${Object.keys(x).filter(k=>x[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canon(x[k]))}}`:JSON.stringify(x)??'null';
const mark=x=>{let a=0xdeadbeef,b=0x41c6ce57;const s=canon(x);for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length};
const without=({id,...x})=>x;
function docs(S){
  const D=new Map();
  for(const r of S.routines)D.set('routine/'+r.id,without(r));
  for(const p of S.programs||[])D.set('program/'+p.id,without(p));
  for(const s of S.sessions)D.set('session/'+s.id,without(s));
  for(const[id,e]of Object.entries(S.custom))D.set('custom/'+id,without(e));
  for(const[id,m]of Object.entries(S.memories))D.set('memory/'+id,m);
  D.set('settings/settings',{...Object.fromEntries(SETTINGS.map(k=>[k,S[k]])),order:S.routines.map(r=>r.id),tz:S.tz||''});
  return D;
}
// What a program says, apart from the days that were skipped and whether it is in use.
const body=p=>mark({name:p.name,about:p.about,weeks:p.weeks});
const splitKey=k=>{const i=k.indexOf('/');return[k.slice(0,i),k.slice(i+1)]};
// People can paste the code from the email, the link itself, or what the page behind the link copies.
function proof(email,text){
  let t=String(text||'').trim();try{t=decodeURIComponent(t)}catch{}
  const x=t.match(/access_token=([\w.-]+)/),y=t.match(/refresh_token=([\w-]+)/);if(x&&y)return{session:{access_token:x[1],refresh_token:y[1]}};
  const m=t.replace(/&amp;/g,'&').match(/[?&]token=([\w-]{20,})&type=(signup|magiclink|email)\b/);
  if(m)return{token_hash:m[1],type:m[2]};
  const c=t.replace(/\s/g,'');return email&&/^\d{6,8}$/.test(c)?{email,token:c,type:'email'}:null;
}
// A copied session is renewed at once. The copy left in the clipboard stops working at the next renewal, within an hour or so.
async function enter(sb,p){
  if(!p.session)return sb.auth.verifyOtp(p);
  const r=await sb.auth.setSession(p.session);return r.error?r:sb.auth.refreshSession();
}
const emptyShadow=owner=>({v:5,owner,cursor:0,items:{}});
// Older versions skipped programs (before 2) and dropped the warm-up mark (before 3) or the exact muscles of an exercise (before 4) or the kind of each set (before 5), so the first sync after the update reads everything again.
// again: take the same revision once more, unless this phone changed the row.
const upgrade=sh=>{if(sh&&sh.v!==5){const old=!(sh.v>=2);sh.v=5;sh.cursor=0;for(const k of Object.keys(sh.items))if(old&&k.startsWith('program/'))delete sh.items[k];else if(/^(routine|program|session|custom)\//.test(k))sh.items[k].again=true}return sh};
// What this phone changed since the last sync.
function pending(S,sh){
  const D=docs(S),out=[];
  for(const[key,data]of D){const o=sh.items[key],h=mark(data);if(o?.h!==h){const[kind,id]=splitKey(key);out.push({kind,id,data,base:o?.rev||0,h})}}
  for(const[key,o]of Object.entries(sh.items))if(!o.gone&&!D.has(key)){const[kind,id]=splitKey(key);out.push({kind,id,deleted:true,...(kind==='program'?{data:{}}:{}),base:o.rev,h:null})}
  return out;
}
function pushed(sh,sent,done){
  for(const d of done){const c=sent.find(x=>x.kind===d.kind&&x.id===d.id),key=d.kind+'/'+d.id;sh.items[key]=c.deleted?{rev:d.rev,gone:true}:{rev:d.rev,h:c.h,...(c.kind==='settings'?{full:c.data}:c.kind==='program'?{b:body(c.data)}:{})}}
}
// Applies rows from the account. fix() cleans a row the way the app cleans its own data; factory holds the starting routines.
function pull(S,sh,rows,fix,factory,newId){
  let changed=false;const copies=[];
  const set=(kind,id,data)=>{changed=true;
    if(kind==='routine'||kind==='session'||kind==='program'){const L=kind==='routine'?S.routines:kind==='session'?S.sessions:S.programs,i=L.findIndex(x=>x.id===id);if(!data){if(i>=0)L.splice(i,1)}else if(i>=0)L[i]={id,...data};else L.push({id,...data})}
    else if(kind==='custom'){if(data)S.custom[id]={id,...data};else delete S.custom[id]}
    else if(kind==='memory'){if(data)S.memories[id]=data;else delete S.memories[id]}
    else if(data){for(const k of SETTINGS)if(k in data)S[k]=data[k];const o=data.order||[],at=r=>{const i=o.indexOf(r.id);return i<0?1e9:i};S.routines.sort((a,b)=>at(a)-at(b))}
  };
  // Settings last, because they also carry the order of the routines.
  for(const row of [...rows].sort((a,b)=>(a.kind==='settings')-(b.kind==='settings')||a.rev-b.rev)){
    const{kind,id,rev}=row,key=kind+'/'+id,o=sh.items[key];
    const again=o?.again&&rev===o.rev;if(o)delete o.again;
    if(o&&rev<=o.rev&&!again)continue;
    const D=docs(S),mine=D.get(key),h=mine&&mark(mine),untouched=o?(o.gone?!mine:mine&&o.h===h):!mine||kind==='routine'&&factory[id]===h||kind==='settings';
    if(again&&!untouched)continue;
    const theirs=row.deleted?null:fix(kind,id,row.data);
    if(untouched||mine&&theirs&&mark(theirs)===h){if(!(mine&&theirs&&mark(theirs)===h)&&(mine||theirs))set(kind,id,theirs)}
    else if(kind==='settings'){const was=o?.full||{},m={...theirs};for(const k of Object.keys(mine))if(canon(mine[k])!==canon(was[k]))m[k]=mine[k];set(kind,id,m);sh.items[key]={rev,h:'',full:theirs};continue}
    else if(kind==='routine'&&theirs){if(mine){const c={...mine,id:newId(),name:mine.name+' (this phone)',on:false};S.routines.push(c);copies.push(c.name)}set(kind,id,theirs)}
    // Changed by Claude while this phone skipped a day: keep both. If the phone edited it too, its version stays as a copy.
    else if(kind==='program'&&theirs&&mine){if(o?.b!==body(mine)&&body(mine)!==body(theirs)){const c={...mine,id:newId(),name:mine.name+' (this phone)',on:false,at:0};S.programs.push(c);copies.push(c.name)}set(kind,id,{...theirs,skip:[...new Set([...theirs.skip,...mine.skip])]});sh.items[key]={rev,h:mark(theirs),b:body(theirs)};continue}
    else{sh.items[key]={rev,h:'',...(mine?{}:{h:'-'})};continue} // The phone keeps its version and sends it next.
    const now=docs(S).get(key);
    sh.items[key]=theirs?{rev,h:mark(now),...(kind==='settings'?{full:now}:kind==='program'?{b:body(now)}:{})}:{rev,gone:true};
  }
  for(const r of rows)if(r.rev>sh.cursor)sh.cursor=r.rev;
  return{changed,copies};
}
if(typeof module!=='undefined')module.exports={upgrade,canon,mark,docs,pending,pushed,pull,emptyShadow,proof,enter,SETTINGS};
