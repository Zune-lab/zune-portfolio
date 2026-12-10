// Chuyển trang kiểu "cửa chớp": 5 thanh màu nhấn quét lên che màn hình, đổi trang phía sau, rồi bay tiếp lên.
// Bật "giảm chuyển động" -> đổi thẳng. Bấm liên tiếp -> chỉ lấy trang cuối cùng.
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './env.js';

const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)';
let pending = null; // khác null = màn đang đóng, chưa đổi trang

export function pageTransition(update, dir = 'forward') {
  if (prefersReducedMotion()) return update();
  if (pending) { pending = update; return undefined; }
  pending = update;
  document.querySelector('.pt-curtain')?.remove();

  const curtain = document.createElement('div');
  curtain.className = 'pt-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  const bars = Array.from({ length: 5 }, () => curtain.appendChild(document.createElement('i')));
  document.body.appendChild(curtain);

  const sign = dir === 'back' ? -1 : 1;
  const run = (from, to) => Promise.all(bars.map((bar, i) => bar.animate(
    [{ transform: `translateY(${from * sign}%)` }, { transform: `translateY(${to * sign}%)` }],
    { duration: 300, delay: (dir === 'back' ? 4 - i : i) * 35, easing: EASE, fill: 'both' },
  ).finished));
  const swap = () => { const next = pending; pending = null; if (next) flushSync(next); };

  run(101, 0).then(swap).then(() => run(0, -101)).catch(swap).finally(() => curtain.remove());
  return undefined;
}
