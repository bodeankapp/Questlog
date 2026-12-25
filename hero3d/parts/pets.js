/* companions: pets-a.js and pets-b.js each export IDS and build(id,colors)->{root,tick?}. pets-jan.js to pets-jun.js: the boss of a month, small and friendly after he is beaten; each exports build(colors) */
import * as A from './pets-a.js';import * as B from './pets-b.js';
import * as p1 from './pets-jan.js';import * as p2 from './pets-feb.js';import * as p3 from './pets-mar.js';import * as p4 from './pets-apr.js';import * as p5 from './pets-may.js';import * as p6 from './pets-jun.js';
const S={'s-jan':p1,'s-feb':p2,'s-mar':p3,'s-apr':p4,'s-may':p5,'s-jun':p6};
export const IDS=A.IDS.concat(B.IDS,Object.keys(S));
export function build(id,colors){return A.IDS.includes(id)?A.build(id,colors):B.IDS.includes(id)?B.build(id,colors):S[id]?S[id].build(colors||{}):null;}
