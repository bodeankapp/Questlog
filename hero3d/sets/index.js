/* the nine sets. SETS['s_<boss>_<slot>'] = {build}; setOf(id) -> boss of a set piece or of its mythic crown piece (m_, e_), else '' */
import * as snooze from './snooze.js';import * as drake from './drake.js';import * as wraith from './wraith.js';
const FILES={snooze,drake,wraith};
export const SETS={};
Object.keys(FILES).forEach(b=>['helm','chest','legs','boots','weapon','trinket'].forEach(s=>{if(FILES[b][s])SETS['s_'+b+'_'+s]={build:FILES[b][s]};}));
export const setOf=id=>{const m=/^(?:[me]|s)_([a-z]+)(?:_|$)/.exec(id||'');return m?m[1]:'';};
