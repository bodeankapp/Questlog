/* companions: pets-a.js and pets-b.js each export IDS and build(id,colors)->{root,tick?}. pets-jan.js to pets-dec.js: the boss of a month, small and friendly after he is beaten; each exports build(colors) */
import * as A from './pets-a.js';import * as B from './pets-b.js';
import * as p1 from './pets-jan.js';import * as p2 from './pets-feb.js';import * as p3 from './pets-mar.js';import * as p4 from './pets-apr.js';import * as p5 from './pets-may.js';import * as p6 from './pets-jun.js';
import * as p7 from './pets-jul.js';import * as p8 from './pets-aug.js';import * as p9 from './pets-sep.js';import * as p10 from './pets-oct.js';import * as p11 from './pets-nov.js';import * as p12 from './pets-dec.js';
const S={'s-jan':p1,'s-feb':p2,'s-mar':p3,'s-apr':p4,'s-may':p5,'s-jun':p6,'s-jul':p7,'s-aug':p8,'s-sep':p9,'s-oct':p10,'s-nov':p11,'s-dec':p12};
export const IDS=A.IDS.concat(B.IDS,Object.keys(S));
export function build(id,colors){return A.IDS.includes(id)?A.build(id,colors):B.IDS.includes(id)?B.build(id,colors):S[id]?S[id].build(colors||{}):null;}
