/* Singularity, Unbound: the other side of the hole. Everything that fell in comes out as light: a white blade with a cold blue-violet edge, and a white hole at the guard. */
import {singularity} from './m_oldself.js';import {ramp,sat} from './g2.js';
const W=ramp([[0,'#6a4cf0'],[.35,'#9fb8ff'],[.65,'#f0f4ff'],[1,'#ffffff']]),body=(x,y,z)=>W(sat(.62+.25*Math.sin(x*14+y*6)+.18*Math.sin(y*11-x*5)));
export const build=o=>singularity(o,{c:['#ffffff','#8fc8ff','#7a3cf0'],hot:'#7ab4ff',edge:'#8f6cff',white:'#ffffff',metal:'#dfe2f4',wrap:'#3a3278',body,seed:4});
