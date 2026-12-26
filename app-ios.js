/* Herobit on iPhone and iPad. There it is the website, put on the Home Screen: it opens full screen like an app and works offline.
   An app on the Home Screen has a storage of its own, apart from Safari: that is why this comes BEFORE the first start and not after it */
'use strict';
function isIos(){return !isNative()&&(/iPhone|iPad|iPod/.test(navigator.userAgent||'')||/Macintosh/.test(navigator.userAgent||'')&&navigator.maxTouchPoints>1);}
function iosTab(){return isIos()&&!navigator.standalone&&!(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);}
function iosSteps(){var i=function(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';};
  return '<ol><li>'+i('<path d="M12 15V3M8 6.5L12 3l4 3.5M7 10H6a1.5 1.5 0 0 0-1.5 1.5v8A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 18 10h-1"/>')+'<span>Tap <b>Share</b>. Don\u2019t see it? It is behind the <b>three dots</b>.</span></li><li>'+i('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>')+'<span>Scroll down and tap <b>Add to Home Screen</b>.</span></li><li>'+i('<path d="M5 12.5l4.5 4.5L19 7.5"/>')+'<span>Tap <b>Add</b>, then open <b>Herobit</b> from your Home Screen.</span></li></ol>';}
/* the first screen in the browser, only for somebody who has not started yet */
function iosFirst(){if(!iosTab()||state.onb||+state.totalCompleted||document.querySelector('.ios'))return;try{if(sessionStorage.getItem('ql-ios'))return;}catch(e){}
  var e=document.createElement('section');e.className='ios';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','iosh');
  e.innerHTML='<img src="icon-ios.png" alt=""><h1 id="iosh">Get Herobit on your '+(/iPhone/.test(navigator.userAgent)?'iPhone':'iPad')+'</h1><p>Add it to your Home Screen first. Then it opens like any other app, and works offline too.</p>'+iosSteps()+'<button type="button">Just play in the browser</button>';
  document.body.appendChild(e);e.querySelector('button').addEventListener('click',function(){try{sessionStorage.setItem('ql-ios','1');}catch(x){}e.remove();});}
/* Settings, for somebody who already plays in the browser */
function iosCard(){if(!iosTab())return '';var safe=cloudOn()&&CL.session;
  return foldRow('ios','','Put Herobit on your Home Screen','Opens like a normal app',!!(ui.open&&ui.open.ios))+(ui.open&&ui.open.ios?'<div class="ios set"><p>'+(safe?'Sign in with the same account there, and your progress comes along.':'<b>Sign in here first.</b> The app on your Home Screen starts empty, and your account brings your progress over.')+'</p>'+iosSteps()+'</div>':'');}
