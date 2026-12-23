/* every mythic has its own model: mythic/<file>.js exports build(o) with the same contract as parts/<slot>.js. MYTH[id] = module.
   Not listed here = the general mythic look of its slot in parts/ */
export const MYTH={};
import * as m_golem from './m_golem.js';MYTH.m_golem=m_golem;
import * as m_snooze from './m_snooze.js';MYTH.m_snooze=m_snooze;
import * as m_wraith from './m_wraith.js';MYTH.m_wraith=m_wraith;
import * as m_oldself from './m_oldself.js';MYTH.m_oldself=m_oldself;
import * as e_golem from './e_golem.js';MYTH.e_golem=e_golem;
