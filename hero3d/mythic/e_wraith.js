/* Good Enough, Forever: the same broken sword in white steel, the dragon poured in gold, a little longer; crimson petals and stars run off the edge. */
import {katana} from './m_wraith.js';
export const build=o=>katana(o,{len:1.80,w:.150,metal:{flat:'#f2ece0',edge:'#ffffff',temper:'#e6b54e',d:.048},ink:{c:'#d81f2c',c2:'#f0a020'},wrap:'#f3ede2',guard:'#f2ece0',hot:'#ffcf5a',fire:['#f0a020','#ffcf5a','#fff6da'],
  sheathOf:{main:'#f2ece0',ring:'#a81c28',trim:'#e2a53c',cord:'#a81c28',P:[[.40,.10,.36],[.47,.0,.10],[.54,-.11,-.20],[.61,-.22,-.52],[.67,-.32,-.90]],w:.066},
  fxs:[K=>['petal',{color:'#ff8a7a',color2:'#b01f2b',n:9,pts:[.2,.4,.6,.8,.95].map(k=>[...K.at(k,-1),0]),size:[.10,.24,.10],scale:.60,speed:.8,seed:3}],K=>['stardust',{color:'#fff6d0',color2:'#ffb640',n:14,pts:[.2,.4,.6,.8,.95].map(k=>[...K.mid(k),0]),size:[.14,.24,.12],scale:.85,speed:.7,seed:6}]]});
