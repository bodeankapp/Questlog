/* Herobit: more than one account on this phone. Loaded after app-gcal.js.
   The account you play has its things under the usual keys. The others wait under "ql-a:<user id>:<key>", with their own session, so switching
   needs no password and works offline. Switching = save, upload, swap the keys, reload: nothing in memory can end up in the wrong account.
   "ql-accts" is only the list to show: id, email, hero name, level. */
'use strict';
var ACC_KEYS=[KEY,'ql-sync','ql-gcal','ql-snaps','ql-bub','ql-bubm','ql-lore','ql-streak','ql-draft','ql-session'];
function accGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function accDel(k){try{localStorage.removeItem(k);}catch(e){}}
function accPre(id){return 'ql-a:'+id+':';}
function accMe(){return CL.session&&CL.session.user&&CL.session.user.id||(clGet('ql-sync')||{}).uid||'';}
function accAll(){var l=clGet('ql-accts');return Array.isArray(l)?l.filter(function(a){return a&&a.id;}):[];}
/* the ones that wait on this phone */
function accOthers(){var me=accMe();return accAll().filter(function(a){return a.id!==me&&accGet(accPre(a.id)+'ql-session')!=null;});}
function accNote(){var u=CL.session&&CL.session.user;if(!u||!u.id||!state)return;var l=accAll(),o={id:u.id,email:u.email||'',name:state.name||'Hero',lv:lvl()},i=l.findIndex(function(a){return a.id===o.id;});if(i<0)l.push(o);else l[i]=o;clSet('ql-accts',l);}
function accForget(id){ACC_KEYS.forEach(function(k){accDel(accPre(id)+k);});clSet('ql-accts',accAll().filter(function(a){return a.id!==id;}));}
/* put the playing account away under its id (or throw it away, drop) and take the other one out. false = no room, nothing changed */
function accSwap(from,to,drop){var was={},ok=true,p=accPre(from);
  ACC_KEYS.forEach(function(k){was[k]=accGet(k);accDel(k);});accDel(BAK);accDel(KEY+'-broken');
  if(!drop)ACC_KEYS.forEach(function(k){if(was[k]==null)accDel(p+k);else if(!lsPut(p+k,was[k])&&k!=='ql-snaps')ok=false;});
  if(!ok){ACC_KEYS.forEach(function(k){accDel(p+k);});ACC_KEYS.forEach(function(k){if(was[k]!=null)lsPut(k,was[k]);});return false;}
  p=accPre(to);ACC_KEYS.forEach(function(k){var v=accGet(p+k);if(v!=null){accDel(p+k);lsPut(k,v);}});return true;}
function accCover(t){var e=document.createElement('div');e.id='accw';e.setAttribute('role','status');e.innerHTML='<b>'+esc(t)+'</b>';document.body.appendChild(e);}
function accUncover(){var e=document.getElementById('accw');if(e)e.remove();}
/* everything online first, but never wait long for it: what is not uploaded goes along with the account and is sent when it is played again */
function accSettle(){save();return Promise.race([clFresh().then(clPush).catch(function(){}),new Promise(function(r){setTimeout(r,6000);})]);}
function accFull(){accUncover();CL.busy=false;toast('This phone has no room left for a second account.');render();}
function accGo(id,drop){if(CL.moving)return;var a=accOthers().filter(function(x){return x.id===id;})[0],me=accMe();if(!a)return;CL.moving=true;accCover('Switching to '+(a.name||a.email)+'…');
  (drop?Promise.resolve():accSettle()).then(function(){if(!drop)accNote();
    if(!accSwap(me,id,drop)){CL.moving=false;return accFull();}CL.hold=true;if(drop&&me)accForget(me);clSet('ql-acc-hi',a.name||a.email);location.reload();});}
/* somebody signed in: j is the new session. Somebody else than who plays now = that account opens next to this one.
   ready = a promise with the Google Calendar data of the new account, when it came along */
function accIn(j,name,ready){var id=j&&j.user&&j.user.id,me=accMe(); /* also when his session ended: his progress stays his */
  if(!me||!id||me===id){var add=ui.addAcc;ui.addAcc=0;clKeep(j);clAfterLogin(name);if(add&&me)toast('You already play with this account.');return Promise.resolve(false);}
  CL.moving=true;accCover('Opening your account…');
  return Promise.all([accSettle(),ready||null]).then(function(r){accNote();
    if(!accSwap(me,id)){CL.moving=false;accFull();return false;}
    clKeep(j);if(r[1])clSet('ql-gcal',r[1]);
    if(accGet(KEY)==null){var s=normalize(seed());if(name)s.name=name.slice(0,16);s.theme=state.theme;s.ui=state.ui;lsPut(KEY,JSON.stringify(s));}
    CL.hold=true;location.reload();return true;});}

/* ---------- on the screen ---------- */
function accFace(a){return '<i class="acc-f" style="--h:'+(Array.from(a.id).reduce(function(h,c){return (h*31+c.charCodeAt(0))%360;},7))+'" aria-hidden="true">'+esc((a.name||a.email||'?').charAt(0).toUpperCase())+'</i>';}
function accText(a){return '<span class="acc-t"><b>'+esc(a.name||'Hero')+' <small class="num">Lv '+(+a.lv||1)+'</small></b><span class="small muted">'+esc(a.email)+'</span></span>';}
function accRows(l){return l.map(function(a){return '<button class="acc" data-act="acc-go" data-id="'+esc(a.id)+'" aria-label="Switch to '+esc((a.name||'Hero')+', '+a.email)+'">'+accFace(a)+accText(a)+'<span class="acc-s">Switch</span></button>';}).join('');}
/* top of More: who plays now; a tap shows the others */
function accBar(){if(!cloudOn()||!CL.session)return '';accNote();var me=accMe(),a=accAll().filter(function(x){return x.id===me;})[0],l=accOthers();if(!a)return '';
  return '<section class="card acc-c"><button class="acc me" data-act="acc-open" aria-expanded="'+!!ui.accOpen+'" aria-label="Accounts: '+esc((a.name||'Hero')+', '+a.email)+'">'+accFace(a)+accText(a)+'<span class="acc-m" aria-hidden="true">'+l.slice(0,3).map(accFace).join('')+'</span>'+ic('chev')+'</button>'+
   (ui.accOpen?'<div class="accs">'+accRows(l)+'<button class="acc add" data-act="acc-add"><i class="acc-f" aria-hidden="true">+</i><span class="acc-t"><b>Add another account</b></span></button></div>':'')+'</section>';}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act;
  if(a==='acc-go')accGo(b.dataset.id);
  else if(a==='acc-open'){ui.accOpen=!ui.accOpen;render();}
  else if(a==='acc-add'){ui.addAcc=1;CL.mode='signin';CL.err=CL.msg='';render();window.scrollTo(0,0);}
  else if(a==='acc-no'){ui.addAcc=0;CL.err=CL.msg='';render();window.scrollTo(0,0);}});
(function(){var n=clGet('ql-acc-hi');if(n){clSet('ql-acc-hi',null);setTimeout(function(){toast('Hi '+n+'!',true);},900);}})();
