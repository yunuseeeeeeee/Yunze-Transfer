(function(){
var SUPABASE_URL="https://ykgnpjpevnbdycefpuxd.supabase.co",SUPABASE_KEY="sb_publishable_WCPzhyAcIVLU_ln7ILWmVw_kcDB-EBl";
var box=document.getElementById('navAuth');if(!box)return;
var sb=null;try{sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY)}catch(e){}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function signIn(){if(!sb){alert('Sign-in is unavailable right now. Please try again later.');return}
sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/'}})}
function signOut(){sb&&sb.auth.signOut()}
function render(session){
 if(!session){box.innerHTML='<button class="auth-btn" id="aIn">Sign in</button>';document.getElementById('aIn').onclick=signIn;return}
 var u=session.user,m=u.user_metadata||{},name=m.full_name||m.name||u.email||'Account',pic=m.avatar_url||m.picture;
 box.innerHTML='<button class="auth-avatar" id="aMenu" aria-label="Account menu">'+(pic?'<img src="'+esc(pic)+'" alt="" referrerpolicy="no-referrer">':'<span>'+esc(name.charAt(0).toUpperCase())+'</span>')+'</button>'
 +'<div class="auth-pop" id="aPop" hidden><div class="auth-who"><b>'+esc(name)+'</b><span>'+esc(u.email)+'</span></div><button id="aOut">Sign out</button></div>';
 var pop=document.getElementById('aPop');
 document.getElementById('aMenu').onclick=function(e){e.stopPropagation();pop.hidden=!pop.hidden};
 document.getElementById('aOut').onclick=signOut;
}
document.addEventListener('click',function(){var p=document.getElementById('aPop');if(p)p.hidden=true});
render(null);
if(sb){sb.auth.getSession().then(function(r){render(r.data.session)});sb.auth.onAuthStateChange(function(_e,s){render(s)})}
})();
