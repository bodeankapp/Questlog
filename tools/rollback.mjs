/* Puts an earlier version of the app back in one step:  node tools/rollback.mjs 165
   Phones only take a higher number, so the old files come back under a new one. The Android part, the build and these tools stay as they are,
   and so does the update code (app-native.js), unless you add --all. Makes one commit; publish it with git push. */
import {execFileSync} from 'child_process';import fs from 'fs';
const git=(...a)=>execFileSync('git',a,{maxBuffer:64e6}).toString().trim(),want=+process.argv[2],all=process.argv.includes('--all');
if(!want){console.log('which version? node tools/rollback.mjs 165');process.exit(1);}
if(git('status','--porcelain')){console.log('There are unsaved changes. Commit them first.');process.exit(1);}
const ver=h=>{try{return +(/questlog-v(\d+)/.exec(git('show',h+':sw.js'))||[])[1];}catch(e){return 0;}},now=ver('HEAD'),from=git('log','--first-parent','--format=%h').split('\n').find(h=>ver(h)===want);
if(!from){console.log('Version '+want+' was not found.');process.exit(1);}if(want>=now){console.log('Already on version '+now+'.');process.exit(1);}
const keep=f=>/^(\.github|android-build|tools)\//.test(f)||(!all&&f==='app-native.js'),old=new Set(git('ls-tree','-r','--name-only',from).split('\n')),cur=git('ls-tree','-r','--name-only','HEAD').split('\n');
const gone=cur.filter(f=>!old.has(f)&&!keep(f)),back=[...old].filter(f=>!keep(f)),chunk=(l,f)=>{for(let i=0;i<l.length;i+=200)f(l.slice(i,i+200));};
chunk(back,l=>git('checkout',from,'--',...l));chunk(gone,l=>git('rm','-q','--',...l));
const next=now+1;for(const f of ['index.html','sw.js'])fs.writeFileSync(f,fs.readFileSync(f,'utf8').replaceAll('?v='+want,'?v='+next).replaceAll('questlog-v'+want,'questlog-v'+next));
git('add','-A');git('commit','-qm','Back to version '+want+' (published as v'+next+')');console.log('Version '+want+' is back as v'+next+'. Run the tests, then git push.');
