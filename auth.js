(function(){
var SUPABASE_URL="https://ykgnpjpevnbdycefpuxd.supabase.co",SUPABASE_KEY="sb_publishable_WCPzhyAcIVLU_ln7ILWmVw_kcDB-EBl";
var box=document.getElementById('navAuth');if(!box)return;
var sb=null;try{sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){}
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
 +(up?'<input id="amN" type="text" maxlength="30" placeholder="Your name" autocomplete="name">':'')+'<input id="amE" type="email" placeholder="Email" autocomplete="email"><input id="amP" type="password" placeholder="Password'+(up?' (8+ characters)':'')+'" autocomplete="'+(up?'new-password':'current-password')+'">'
 +'<button class="am-main" id="amGo">'+(up?'Create account':'Sign in')+'</button><p class="am-msg" id="amMsg"></p>'
 +'<div class="am-foot">'+(up?'<a id="amSw">Already have an account? Sign in</a>':'<a id="amSw">Create an account</a><a id="amFp">Forgot password?</a>')+'</div>';
 function agreed(){if(document.getElementById('amAgree').checked)return true;msg('Please accept the Terms and Privacy Policy first.');return false}
 document.getElementById('amG').onclick=function(){if(agreed())oauth()};
 document.getElementById('amSw').onclick=function(){draw(up?'in':'up')};
 var fp=document.getElementById('amFp');if(fp)fp.onclick=function(){var e=document.getElementById('amE').value.trim();if(!e)return msg('Enter your email first.');
  sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+'/'}).then(function(r){msg(r.error?r.error.message:'If that email has an account, a reset link is on its way.',!r.error)})};
 document.getElementById('amGo').onclick=function(){var e=document.getElementById('amE').value.trim(),p=document.getElementById('amP').value;
  if(!e||!p)return msg('Enter your email and password.');
  if(up){if(!agreed())return;var nm=document.getElementById('amN').value.trim();if(nm.length<2)return msg('Enter your name (2 to 30 characters).');if(p.length<8)return msg('Use at least 8 characters.');
   sb.auth.signUp({email:e,password:p,options:{emailRedirectTo:location.origin+'/',data:{display_name:nm}}}).then(function(r){if(r.error)return msg(r.error.message);
    if(r.data.session)closeModal();else msg('Check your email to confirm your account, then sign in.',1)})}
  else sb.auth.signInWithPassword({email:e,password:p}).then(function(r){if(r.error)msg(r.error.message);else closeModal()})};
}
var cur=null,prompted=null;
function dispName(u){var m=u.user_metadata||{};return m.display_name||m.full_name||m.name||(u.email||'Account').split('@')[0]}
function saveName(v,done){v=(v||'').trim();if(v.length<2||v.length>30)return msg('Use 2 to 30 characters.');
 sb.auth.updateUser({data:{display_name:v}}).then(function(r){if(r.error)msg(r.error.message);else done&&done()})}
function openName(s){var m=s.user.user_metadata||{};closeModal();modal=document.createElement('div');modal.className='am';
 modal.innerHTML='<div class="am-card" role="dialog" aria-modal="true"><button class="am-x" aria-label="Close">&times;</button><div id="amBody"><h2>What should we call you?</h2><p class="am-sub">This name shows on your account. You can change it any time in My account.</p><input id="amN" type="text" maxlength="30" placeholder="Your name" autocomplete="name" value="'+esc(m.full_name||m.name||'')+'"><button class="am-main" id="amGo">Save</button><p class="am-msg" id="amMsg"></p></div></div>';
 document.body.appendChild(modal);modal.onclick=function(e){if(e.target===modal)closeModal()};modal.querySelector('.am-x').onclick=closeModal;
 var go=function(){saveName(document.getElementById('amN').value,closeModal)};document.getElementById('amGo').onclick=go;
 document.getElementById('amN').onkeydown=function(e){if(e.key==='Enter')go()}}
function maybePrompt(s){if(s&&s.user&&!(s.user.user_metadata||{}).display_name&&prompted!==s.user.id&&!modal){prompted=s.user.id;openName(s)}}
function fmt(b){if(b<1024)return b+' B';if(b<1048576)return (b/1024).toFixed(1)+' KB';if(b<1073741824)return (b/1048576).toFixed(1)+' MB';return (b/1073741824).toFixed(2)+' GB'}
window.addEventListener('yunze:transfer',function(e){if(!sb||!cur)return;var d=e.detail||{};
 sb.from('transfers').insert({user_id:cur.user.id,file_name:String(d.name||'file').slice(0,255),size_bytes:Math.max(0,Math.round(d.size||0)),direction:d.direction==='sent'?'sent':'received'}).then(function(){},function(){})});
function openAccount(){
 if(!sb||!cur)return;closeModal();modal=document.createElement('div');modal.className='am';
 modal.innerHTML='<div class="am-card wide" role="dialog" aria-modal="true"><button class="am-x" aria-label="Close">&times;</button><div id="amBody"><h2>My account</h2><p class="am-sub">Loading...</p></div></div>';
 document.body.appendChild(modal);modal.onclick=function(e){if(e.target===modal)closeModal()};modal.querySelector('.am-x').onclick=closeModal;
 var uid=cur.user.id;
 Promise.all([sb.from('profiles').select('room_name').eq('user_id',uid).maybeSingle(),sb.from('devices').select('id,name').eq('user_id',uid).order('created_at'),sb.from('transfers').select('file_name,size_bytes,direction,created_at').eq('user_id',uid).order('created_at',{ascending:false}).limit(20)]).then(function(r){
  var room=(r[0].data&&r[0].data.room_name)||'',devs=r[1].data||[],tr=r[2].data||[];
  var b=document.getElementById('amBody');if(!b)return;
  b.innerHTML='<h2>My account</h2><p class="am-sub">'+esc(cur.user.email)+'</p>'
  +'<h3 class="am-h">Display name</h3><div class="am-row"><input id="acName" type="text" maxlength="30" placeholder="Your name" value="'+esc(dispName(cur.user))+'"><button class="am-main am-s" id="acNameSave">Save</button></div>'
  +'<h3 class="am-h">Room name</h3><p class="am-sub">A fixed name instead of a random code. Letters, numbers and dashes, 3 to 24 characters.</p><div class="am-row"><input id="acRoom" type="text" maxlength="24" placeholder="my-room" value="'+esc(room)+'"><button class="am-main am-s" id="acSave">Save</button></div>'
  +'<h3 class="am-h">My devices</h3><div id="acDevs">'+(devs.length?devs.map(function(d){return '<div class="am-li"><span>'+esc(d.name)+'</span><button class="am-link" data-del="'+esc(d.id)+'">Remove</button></div>'}).join(''):'<p class="am-sub">No devices yet.</p>')+'</div>'
  +'<div class="am-row"><input id="acDev" type="text" maxlength="60" placeholder="Name this device"><button class="am-main am-s" id="acAdd">Add</button></div>'
  +'<h3 class="am-h">Recent transfers</h3><div>'+(tr.length?tr.map(function(t){return '<div class="am-li"><span>'+(t.direction==='sent'?'Sent':'Received')+' &middot; '+esc(t.file_name)+'</span><span class="am-dim">'+fmt(t.size_bytes)+'</span></div>'}).join('')+'<button class="am-link" id="acClr">Clear history</button>':'<p class="am-sub">Nothing yet. Transfers you make while signed in appear here. Only the file name, size and date are saved, never the file.</p>')+'</div><p class="am-msg" id="amMsg"></p>';
  document.getElementById('acNameSave').onclick=function(){saveName(document.getElementById('acName').value,function(){msg('Saved.',1)})};
  document.getElementById('acSave').onclick=function(){var v=document.getElementById('acRoom').value.trim().toLowerCase();
   if(v&&!/^[a-z0-9-]{3,24}$/.test(v))return msg('Use 3 to 24 letters, numbers or dashes.');
   sb.from('profiles').upsert({user_id:uid,room_name:v||null,updated_at:new Date().toISOString()}).then(function(x){if(!x.error)setRoomName(v||null);msg(x.error?(x.error.code==='23505'?'That name is taken.':x.error.message):'Saved.',!x.error)})};
  document.getElementById('acAdd').onclick=function(){var v=document.getElementById('acDev').value.trim();if(!v)return msg('Enter a device name.');
   sb.from('devices').insert({user_id:uid,name:v}).then(function(x){if(x.error)msg(x.error.message);else openAccount()})};
  b.querySelectorAll('[data-del]').forEach(function(el){el.onclick=function(){sb.from('devices').delete().eq('id',el.getAttribute('data-del')).then(function(){openAccount()})}});
  var c=document.getElementById('acClr');if(c)c.onclick=function(){sb.from('transfers').delete().eq('user_id',uid).then(function(){openAccount()})};
 },function(){var b=document.getElementById('amBody');if(b)b.innerHTML='<h2>My account</h2><p class="am-msg">Could not load your data. Try again later.</p>'});
}
function setRoomName(n){window.yunzeRoomName=n||null;var old=document.getElementById('rnBox');if(old)old.remove();
 var b=document.querySelector('button[onclick="createRoom()"]');if(!n||!b)return;
 var l=document.createElement('label');l.id='rnBox';l.className='rn';l.innerHTML='<input type="checkbox" id="useRoomName" checked><span>Use my room name <b>'+esc(n)+'</b></span>';b.insertAdjacentElement('afterend',l)}
window.openSignUp=function(){openModal('up')};
function render(session){cur=session;document.body.classList.toggle('signed-in',!!session);if(!session)setRoomName(null);else sb&&sb.from('profiles').select('room_name').eq('user_id',session.user.id).maybeSingle().then(function(r){setRoomName(r.data&&r.data.room_name)},function(){});
 if(!session){box.innerHTML='<button class="auth-btn" id="aIn">Sign in</button>';document.getElementById('aIn').onclick=function(){openModal('in')};return}
 var u=session.user,m=u.user_metadata||{},name=dispName(u),pic=m.avatar_url||m.picture;
 box.innerHTML='<button class="auth-avatar" id="aMenu" aria-label="Account menu">'+(pic?'<img src="'+esc(pic)+'" alt="" referrerpolicy="no-referrer">':'<span>'+esc(name.charAt(0).toUpperCase())+'</span>')+'</button>'
 +'<div class="auth-pop" id="aPop" hidden><div class="auth-who"><b>'+esc(name)+'</b><span>'+esc(u.email)+'</span></div><button id="aAcct">My account</button><button id="aOut">Sign out</button></div>';
 var pop=document.getElementById('aPop');
 document.getElementById('aMenu').onclick=function(e){e.stopPropagation();pop.hidden=!pop.hidden};
 document.getElementById('aOut').onclick=signOut;document.getElementById('aAcct').onclick=function(){openAccount()};
}
document.addEventListener('click',function(){var p=document.getElementById('aPop');if(p)p.hidden=true});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
if(sb){box.style.visibility='hidden';setTimeout(function(){box.style.visibility=''},1500)}else render(null);
if(sb){sb.auth.getSession().then(function(r){render(r.data.session);box.style.visibility='';maybePrompt(r.data.session)},function(){render(null);box.style.visibility=''});
 sb.auth.onAuthStateChange(function(ev,s){render(s);if(ev==='PASSWORD_RECOVERY')openModal('reset');else if(ev==='SIGNED_IN'&&mode!=='reset'){closeModal();setTimeout(function(){maybePrompt(s)},50)}})}
})();
