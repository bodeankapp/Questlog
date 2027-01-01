/* Herobit: going back. The back gesture (or button) of the phone closes what lies on top, and otherwise returns to the page before this one, at the place where it was.
   On an empty trail it goes to Home, and from Home the app steps aside. Windows can also be swiped down. Loaded after app-native.js. */
'use strict';
var BK={st:[],cur:null,y:0,web:false};
var BKF=['tab','sub','projId','pjNew','advAdd','backTab','wv','wt'];
function bkSnap(){var v=BKF.map(function(f){var x=ui[f];return x===undefined||x===false||x===''||x===0?null:x;});return {v:v,k:JSON.stringify(v.filter(function(x,i){return BKF[i]!=='backTab';})),y:0};}
/* at the end of every render(): a new page goes on the trail. Somebody who used the Back button on the page itself steps back on the trail too (a tap on the menu below is always a step forward). A fight is no page */
function bkNote(){var c,l=BK.st.length;if(ui.arena!=null)return;c=bkSnap();if(!BK.cur){BK.cur=c;return;}if(c.k===BK.cur.k)return;
  if(l&&!BK.nav&&BK.st[l-1].k===c.k)BK.st.pop();else{BK.cur.y=BK.y;BK.st.push(BK.cur);if(l>20)BK.st.shift();}BK.cur=c;BK.nav=false;BK.y=window.scrollY;bkWeb();}
document.addEventListener('click',function(e){BK.nav=!!(e.target.closest&&e.target.closest('.nb'));},true);
window.addEventListener('scroll',function(){if(!ui.modal)BK.y=window.scrollY;},{passive:true});
function bkGo(p){BKF.forEach(function(f,i){ui[f]=p.v[i];});ui.arena=null;ui.menuId=ui.evMenu=ui.confirmId=ui.evConfirm=null;ui.advMenu=ui.advAsk=false;BK.cur=p;
  try{render();}catch(e){ui.tab='home';ui.sub=null;BK.st=[];BK.cur=null;render();}
  window.scrollTo(0,p.y);BK.y=p.y;}
function bkClick(q){var b=document.querySelector(q);if(b)b.click();return !!b;}
/* what lies on top of the page: true when something was closed (or has to finish first) */
function bkTop(){var m;
  if(document.getElementById('accw')||ui.fighting)return true;
  if(QF.el){qfClose();return true;}
  if(JC.el){JC.el.click();return true;}
  if(bkClick('#updp [data-u="later"]'))return true;
  if(bkClick('.s3sheet .modal [data-act="close"]'))return true;
  if(TP.on){tipsEnd();return true;}
  if(SHEET.open){sheetHide();return true;}
  if(TR.on){tourEnd();return true;}
  if((m=document.getElementById('lvup'))){m.click();return true;}
  if(ui.modal){ui.modal=null;render();return true;}
  if(pfClose())return true;
  return false;}
/* true = done, false = there is nothing left to go back to */
function qlBack(){if(!state)return false;var a=document.activeElement;if(a&&a.blur&&a!==document.body)a.blur();
  if(bkTop())return true;
  if(S3.on)return bkClick('#s3 [data-s3="back"]')||bkClick('#s3 [data-s3="heroes"]');
  if(gateView())return bkClick('[data-act="s3-noauth"]')||bkClick('[data-act="onb-back"]')||bkClick('[data-act="onb-cancel"]');
  if(ui.sel){selEnd();render();return true;}
  if(ui.form||ui.evForm){ui.form=false;ui.editId=null;ui.evForm=null;render();return true;}
  if(ui.menuId||ui.evMenu||ui.advMenu||ui.advAsk){ui.menuId=ui.evMenu=null;ui.advMenu=ui.advAsk=false;render();return true;}
  if(ui.arena==='sea'){seaLeave();return true;}
  if(BK.st.length){bkGo(BK.st.pop());return true;}
  if(ui.tab!=='home'||ui.sub){ui.tab='home';ui.sub=null;ui.backTab=null;ui.arena=null;BK.cur=null;window.scrollTo(0,0);render();return true;}
  return false;}
/* the Android app */
(function(){var A=isNative()&&nPlug('App');if(!A||!A.addListener)return;A.addListener('backButton',function(){if(!qlBack()&&A.minimizeApp)A.minimizeApp();});})();
/* the website: one extra step in the browser's history catches the gesture as long as there is something to go back to */
function bkWeb(){if(isNative()||BK.web||!/^http/.test(location.protocol)||!(BK.st.length||ui.modal))return;try{history.pushState({ql:1},'');BK.web=true;}catch(e){}}
window.addEventListener('popstate',function(){if(isNative()||!BK.web)return;BK.web=false;qlBack();bkWeb();});
document.addEventListener('click',function(){setTimeout(bkWeb,0);});

/* ---------- a window follows the finger down, and goes away when it is let go low enough or fast enough ---------- */
var SW={el:null,on:false,y:0,x:0,dy:0,t:0,v:0};
function swShut(card){var u=card.closest('#updp'),s=card.closest('.s3sheet');if(u)bkClick('#updp [data-u="later"]');else if(s)bkClick('.s3sheet .modal [data-act="close"]');else if(card.closest('#sheet'))sheetHide();else if(ui.modal){ui.modal=null;render();}}
function swSet(y,ms){var e=SW.el,b=e.parentNode;e.style.animation='none';e.style.transition=ms?'transform '+ms+'ms cubic-bezier(.3,.7,.3,1)':'none';e.style.transform=y?'translate3d(0,'+y+'px,0)':'';b.style.setProperty('--swo',Math.max(0,1-y/Math.max(260,e.offsetHeight)).toFixed(3));b.classList.toggle('swp-on',!!y);}
document.addEventListener('touchstart',function(e){SW.el=null;SW.on=false;if(e.touches.length!==1)return;var t=e.target,c=t.closest&&t.closest('.modal>[role="dialog"],#sheet .sheet-card'),n;
  if(!c||t.closest('input[type="range"],select,textarea,canvas,[data-noswipe]'))return;
  for(n=t;n&&n!==c.parentNode;n=n.parentNode)if(n.scrollTop>0)return; /* scrolled down inside: first back to the top */
  SW.el=c;SW.y=e.touches[0].clientY;SW.x=e.touches[0].clientX;SW.t=SW.t0=e.timeStamp;SW.dy=SW.v=0;},{passive:true});
document.addEventListener('touchmove',function(e){var c=SW.el,y,x;if(!c)return;if(e.touches.length!==1||!c.isConnected){if(SW.on&&c.isConnected)swSet(0,160);SW.el=null;return;}
  y=e.touches[0].clientY-SW.y;x=e.touches[0].clientX-SW.x;
  if(!SW.on){if(Math.abs(y)<4&&Math.abs(x)<4)return;if(y<=Math.abs(x)||GH.n){SW.el=null;return;}SW.on=true;clearTimeout(GH.t);GH.t=0;GH.id='';clearTimeout(SH.t);SH.t=0;}
  if(e.cancelable)e.preventDefault();var dt=Math.max(1,e.timeStamp-SW.t);SW.v=SW.v*.35+(y-SW.dy)/dt*.65;SW.t=e.timeStamp;SW.dy=Math.max(0,y);swSet(SW.dy,0);},{passive:false});
function swEnd(e){var c=SW.el,go;SW.el=c&&SW.on?c:null;if(!SW.el)return;SW.on=false;go=e.type==='touchend'&&c.isConnected&&(SW.dy>Math.min(88,c.offsetHeight*.3)||(SW.v>.4||SW.dy/Math.max(1,SW.t-SW.t0)>.25)&&SW.dy>30);
  if(!c.isConnected){SW.el=null;return;}if(!go){swSet(0,180);SW.el=null;return;}
  swSet(window.innerHeight-c.getBoundingClientRect().top+SW.dy+20,170);SW.el=null;if(typeof jBuzz==='function')jBuzz(8);setTimeout(function(){if(c.isConnected)swShut(c);},jReduced()?0:165);}
document.addEventListener('touchend',swEnd);document.addEventListener('touchcancel',swEnd);
