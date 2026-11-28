(function(){
var SUPABASE_URL="https://ykgnpjpevnbdycefpuxd.supabase.co",SUPABASE_KEY="sb_publishable_WCPzhyAcIVLU_ln7ILWmVw_kcDB-EBl";
var box=document.getElementById('navAuth');if(!box)return;
var sb=null;try{sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY)}catch(e){}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function oauth(){sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/'}})}
function signOut(){sb&&sb.auth.signOut()}
var modal=null,mode='in';
function closeModal(){if(modal){modal.remove();modal=null}}
function openModal(view){
 if(!sb){alert('Sign-in is unavailable right now. Please try again later.');return}
 closeModal();modal=document.createElement('div');modal.className='am';
 modal.innerHTML='<div class="am-card" role="dialog" aria-modal="true"><button class="am-x" aria-label="Close">&times;</button><div id="amBody"></div></div>';
 document.body.appendChild(modal);
 modal.onclick=function(e){if(e.target===modal)closeModal()};modal.querySelector('.am-x').onclick=closeModal;
 draw(view||'in');
}
function msg(t,ok){var m=document.getElementById('amMsg');if(m){m.textContent=t||'';m.className='am-msg'+(ok?' ok':'')}}
function draw(view){
 mode=view;var b=document.getElementById('amBody');
 if(view==='reset'){b.innerHTML='<h2>Set a new password</h2><input id="amP" type="password" placeholder="New password (8+ characters)" autocomplete="new-password"><button class="am-main" id="amGo">Save password</button><p class="am-msg" id="amMsg"></p>';
  document.getElementById('amGo').onclick=function(){var p=document.getElementById('amP').value;if(p.length<8)return msg('Use at least 8 characters.');
   sb.auth.updateUser({password:p}).then(function(r){if(r.error)msg(r.error.message);else{msg('Password updated.',1);setTimeout(closeModal,1200)}})};return}
 var up=view==='up';
 b.innerHTML='<h2>'+(up?'Create your account':'Welcome back')+'</h2><p class="am-sub">'+(up?'Free. Sending files never requires an account.':'Sign in to use your saved devices and history.')+'</p>'
 +'<label class="am-ck"><input type="checkbox" id="amAgree"><span>I agree to the <a href="terms.html" target="_blank">Terms</a> and <a href="privacy.html" target="_blank">Privacy Policy</a></span></label>'
 +'<button class="am-g" id="amG"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.700 3.3-8.100z"/><path fill="#34A853" d="M12 23c3 0 5.500-1 7.300-2.700l-3.500-2.700c-1 .7-2.300 1.100-3.800 1.100-2.900 0-5.400-2-6.300-4.600H2.100v2.800A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.700 14.100a6.600 6.600 0 0 1 0-4.200V7.100H2.100a11 11 0 0 0 0 9.800z"/><path fill="#EA4335" d="M12 5.400c1.600 0 3.100.6 4.200 1.700l3.100-3.100A11 11 0 0 0 2.100 7.100l3.600 2.800C6.600 7.400 9.100 5.400 12 5.400z"/></svg>Continue with Google</button>'
 +'<div class="am-or"><span>or use email</span></div>'
 +'<input id="amE" type="email" placeholder="Email" autocomplete="email"><input id="amP" type="password" placeholder="Password'+(up?' (8+ characters)':'')+'" autocomplete="'+(up?'new-password':'current-password')+'">'
 +'<button class="am-main" id="amGo">'+(up?'Create account':'Sign in')+'</button><p class="am-msg" id="amMsg"></p>'
 +'<div class="am-foot">'+(up?'<a id="amSw">Already have an account? Sign in</a>':'<a id="amSw">Create an account</a><a id="amFp">Forgot password?</a>')+'</div>';
 function agreed(){if(document.getElementById('amAgree').checked)return true;msg('Please accept the Terms and Privacy Policy first.');return false}
 document.getElementById('amG').onclick=function(){if(agreed())oauth()};
 document.getElementById('amSw').onclick=function(){draw(up?'in':'up')};
 var fp=document.getElementById('amFp');if(fp)fp.onclick=function(){var e=document.getElementById('amE').value.trim();if(!e)return msg('Enter your email first.');
  sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+'/'}).then(function(r){msg(r.error?r.error.message:'If that email has an account, a reset link is on its way.',!r.error)})};
 document.getElementById('amGo').onclick=function(){var e=document.getElementById('amE').value.trim(),p=document.getElementById('amP').value;
  if(!e||!p)return msg('Enter your email and password.');
  if(up){if(!agreed())return;if(p.length<8)return msg('Use at least 8 characters.');
   sb.auth.signUp({email:e,password:p,options:{emailRedirectTo:location.origin+'/'}}).then(function(r){if(r.error)return msg(r.error.message);
    if(r.data.session)closeModal();else msg('Check your email to confirm your account, then sign in.',1)})}
  else sb.auth.signInWithPassword({email:e,password:p}).then(function(r){if(r.error)msg(r.error.message);else closeModal()})};
}
function render(session){
 if(!session){box.innerHTML='<button class="auth-btn" id="aIn">Sign in</button>';document.getElementById('aIn').onclick=function(){openModal('in')};return}
 var u=session.user,m=u.user_metadata||{},name=m.full_name||m.name||u.email||'Account',pic=m.avatar_url||m.picture;
 box.innerHTML='<button class="auth-avatar" id="aMenu" aria-label="Account menu">'+(pic?'<img src="'+esc(pic)+'" alt="" referrerpolicy="no-referrer">':'<span>'+esc(name.charAt(0).toUpperCase())+'</span>')+'</button>'
 +'<div class="auth-pop" id="aPop" hidden><div class="auth-who"><b>'+esc(name)+'</b><span>'+esc(u.email)+'</span></div><button id="aOut">Sign out</button></div>';
 var pop=document.getElementById('aPop');
 document.getElementById('aMenu').onclick=function(e){e.stopPropagation();pop.hidden=!pop.hidden};
 document.getElementById('aOut').onclick=signOut;
}
document.addEventListener('click',function(){var p=document.getElementById('aPop');if(p)p.hidden=true});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
render(null);
if(sb){sb.auth.getSession().then(function(r){render(r.data.session)});
 sb.auth.onAuthStateChange(function(ev,s){render(s);if(ev==='PASSWORD_RECOVERY')openModal('reset');else if(ev==='SIGNED_IN'&&mode!=='reset')closeModal()})}
})();
