// Most tests check one feature on an already set-up app, so they skip the first-start questions and the tour.
// They also run without online accounts (no calls to the real Supabase project).
// tests/onboarding.test.js and tests/accounts.test.js do not load this file: they test those screens.
require('./_http'); // the app is served over http, not file:// (see _http.js)
const pw=require('playwright');
if(!pw.chromium.__qlPatched){
  const launch=pw.chromium.launch.bind(pw.chromium);
  pw.chromium.launch=async(...a)=>{const b=await launch(...a);const nc=b.newContext.bind(b);
    b.newContext=async(...x)=>{const c=await nc(...x);await c.addInitScript(()=>{try{localStorage.setItem('ql-skip-intro','1');}catch(e){}window.QL_CLOUD={url:'',key:''};});return c;};
    b.newPage=async(...x)=>{const c=await b.newContext(...x);return c.newPage();};
    return b;};
  pw.chromium.__qlPatched=true;}

// Some tests save screenshots; a missing folder (as on GitHub) must not fail them.
const fsx=require('fs');try{fsx.mkdirSync('/home/claude/style-shots',{recursive:true});}catch(e){
  const L=pw.chromium.launch.bind(pw.chromium);pw.chromium.launch=async(...a)=>{const b=await L(...a);const np=b.newPage.bind(b),nc=b.newContext.bind(b),fix=p=>{const s=p.screenshot.bind(p);p.screenshot=o=>s(Object.assign({},o,{path:undefined}));return p;};
    b.newPage=async(...x)=>fix(await np(...x));b.newContext=async(...x)=>{const c=await nc(...x),q=c.newPage.bind(c);c.newPage=async()=>fix(await q());return c;};return b;};}
