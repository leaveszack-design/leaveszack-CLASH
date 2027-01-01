// Keep Up: the whole story in one place
export {WHO} from './story1.js'; import {ONE, ASK} from './story1.js'; import {TWO} from './story2.js'; import {FIVE} from './story3.js'; import {NEXT} from './rules.js';
export {STAIRS, LAST_PAGES, MOVES, WHAT, TOLD, NOTES, WAITING, CHOOSING} from './story3.js';
export const CH = {...ONE, ...TWO, ...FIVE}; for (const k in CH) CH[k].ask ??= ASK[NEXT[k].n];
