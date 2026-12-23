/* companions: pets-a.js and pets-b.js each export IDS and build(id,colors)->{root,tick?} */
import * as A from './pets-a.js';import * as B from './pets-b.js';
export const IDS=A.IDS.concat(B.IDS);
export function build(id,colors){return A.IDS.includes(id)?A.build(id,colors):B.IDS.includes(id)?B.build(id,colors):null;}
