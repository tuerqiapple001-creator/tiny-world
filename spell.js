// 每个词能分块听的配音和字母名，数据在 spelld.js，进游戏后再下
import { grab } from './get.js';
export const SW = {}, SL = {};
export const fill = () => grab('spelld', 1).then(m => { for (const w in m.SW) SW[w] = m.SW[w]; Object.assign(SL, m.SL); });
