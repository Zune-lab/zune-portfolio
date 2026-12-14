// Chuyển trang: một tấm mép cong mang tên trang đích quét lên che màn hình, đổi trang phía sau, rồi bay tiếp.
// Bật "giảm chuyển động" -> đổi thẳng. Bấm liên tiếp -> chỉ lấy trang cuối cùng.
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './env.js';

const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)';
let pending = null; // khác null = màn đang đóng, chưa đổi trang

export function pageTransition(update, dir = 'forward', label = '') {
  if (prefersReducedMotion()) return update();
  if (pending) { pending = update; return undefined; }
  pending = update;
  document.querySelector('.pt-curtain')?.remove();

  const curtain = document.createElement('div');
  curtain.className = 'pt-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  const sheet = curtain.appendChild(document.createElement('div'));
  const word = sheet.appendChild(document.createElement('p'));
  word.textContent = label;
  document.body.appendChild(curtain);

  // tấm cong quét qua (kiểu "curve transition" hay gặp ở các site Awwwards, tự viết)
  const sign = dir === 'back' ? -1 : 1;
  const move = (el, from, to, duration, delay = 0) => el.animate(
    [{ transform: `translateY(${from * sign}%)` }, { transform: `translateY(${to * sign}%)` }],
    { duration, delay, easing: EASE, fill: 'both' },
  ).finished;
  const run = (from, to) => Promise.all([move(sheet, from, to, 520), move(word, from / 2, to / 2, 600)]);
  // mép cong căng phẳng khi tấm tới nơi, rồi lại võng khi rời đi
  const [lead, tail] = dir === 'back' ? ['::after', '::before'] : ['::before', '::after'];
  const bend = (pseudoElement, from, to) => sheet.animate(
    [{ transform: `scaleY(${from})` }, { transform: `scaleY(${to})` }],
    { pseudoElement, duration: 520, easing: EASE, fill: 'both' },
  );
  const swap = () => { const next = pending; pending = null; if (next) flushSync(next); };

  bend(lead, 1, 0);
  run(130, 0).then(swap).then(() => { bend(tail, 0, 1); return run(0, -130); }).catch(swap).finally(() => curtain.remove());
  return undefined;
}
