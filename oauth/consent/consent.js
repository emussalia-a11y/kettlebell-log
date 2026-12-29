'use strict';
// Where the person lets an assistant into their log. The assistant sends them here from its own site.
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=new URLSearchParams(location.search).get('authorization_id');
let sb,email='',t;
const show=h=>{$('#app').innerHTML=h};
const toast=x=>{const el=$('#toast');el.textContent=x;el.classList.add('on');clearTimeout(t);t=setTimeout(()=>el.classList.remove('on'),4000)};
const stop=(h,p)=>show(`<h1 style="margin-top:40px">${h}</h1><p class="m gap">${p}</p>`);
const web=u=>{try{const x=new URL(u);return['https:','http:'].includes(x.protocol)?x:null}catch{return null}};
const leave=u=>{if(web(u))location.replace(u);else stop('This link is not valid','Go back to your assistant and connect again.')};
const emailStep=()=>{show(`<h1 style="margin-top:40px">Sign in to continue</h1><p class="m gap">Use the same email as in the app.</p><form><label class="field">Email<input id="email" type="email" autocomplete="email" required value="${esc(email)}"></label><button class="cta" style="margin-top:20px">Continue</button></form>`);
  on(async()=>{email=$('#email').value.trim();const{error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:false,emailRedirectTo:new URL('../../',location.origin+location.pathname).href}});if(error)return toast(error.status===429?'Too many emails requested. Wait a while and try again.':'The email could not be sent. Check that this is the email you use in the app.');codeStep()})};
const codeStep=()=>{show(`<h1 style="margin-top:40px">Check your email</h1><p class="m gap">We sent it to ${esc(email)}. Type the code. If the email has a link instead, open it, tap Copy sign-in and paste it here.</p><form><label class="field">Code or copied sign-in<input id="code" autocomplete="one-time-code" required></label><button class="cta" style="margin-top:20px">Sign in</button><button type="button" id="other" class="cta alt" style="margin-top:10px">Use another email</button></form>`);
  $('#other').onclick=emailStep;$('#code').focus();
  on(async()=>{const p=proof(email,$('#code').value);if(!p)return toast('Enter the full code, or paste what you copied.');const{error}=await enter(sb,p);if(error)return toast('That did not work. Codes and links can be used once. Ask for a new one.');await consent()})};
// Runs one action at a time and frees the button afterwards.
const on=f=>{const F=$('form');F.onsubmit=async e=>{e.preventDefault();const b=F.querySelector('.cta');b.disabled=true;try{await f()}catch{toast('Something went wrong. Try again.')}b.disabled=false}};
async function consent(){
  const{data,error}=await sb.auth.oauth.getAuthorizationDetails(id);
  if(error||!data)return stop('This request expired','Go back to your assistant and connect again.');
  if(!data.authorization_id)return leave(data.redirect_url);
  const{data:{user}}=await sb.auth.getUser(),to=web(data.redirect_uri||data.redirect_url);
  show(`<h1 style="margin-top:40px">Let ${esc(data.client?.name||'this app')} use your workout log?</h1><p class="m gap">Signed in as ${esc(user?.email)}.</p>
  <div class="goal"><b>It will be able to</b><ul><li>See your routines, workouts, progress and notes</li><li>Create and change routines, which you can undo</li><li>Remember facts about your training, which you can delete</li></ul></div>
  <div class="goal"><b>It will not be able to</b><ul><li>Change or delete your workout history</li></ul></div>
  <p class="gap">You will return to <b>${esc(to?.host||'an unknown address')}</b>. Allow this only if you just started connecting from there.</p>
  <button class="cta" id="yes" style="margin-top:20px">Allow</button><button class="cta alt" id="no" style="margin-top:10px">Do not allow</button>`);
  const answer=ok=>async()=>{$('#yes').disabled=$('#no').disabled=true;const{data,error}=await sb.auth.oauth[ok?'approveAuthorization':'denyAuthorization'](id,{skipBrowserRedirect:true});if(error)return stop('This request expired','Go back to your assistant and connect again.');leave(data.redirect_url)};
  $('#yes').onclick=answer(true);$('#no').onclick=answer(false);
}
(async()=>{
  if(!CLOUD||!id)return stop('Nothing to approve','Start from your assistant: add the connector there and tap Connect.');
  sb=window.supabase.createClient(CLOUD.url,CLOUD.key,{auth:{storageKey:'kettlebell-auth',detectSessionInUrl:false}});
  try{const{data}=await sb.auth.getUser();data.user?await consent():emailStep()}catch{stop('Could not connect','Check your internet connection and reload this page.')}
})();
