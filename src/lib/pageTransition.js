// Chuyển trang bằng View Transitions: nội dung <main> mờ dần ra rồi trang mới trồi lên (CSS ở styles/interaction.css).
// - `dir` = 'forward' | 'back': hướng trồi lên (vào trang con: từ dưới lên, về home: từ trên xuống).
// - Tên `page` chỉ gắn lên <main> trong lúc chuyển (html[data-nav]), nếu gắn cố định thì vòng tròn đổi skin (lib/skin.js) sẽ không phủ được <main>.
// - Trình duyệt chưa hỗ trợ / bật "giảm chuyển động" -> đổi thẳng, không animation.
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './env.js';

export function pageTransition(update, dir = 'forward') {
  if (prefersReducedMotion() || typeof document.startViewTransition !== 'function') return update();
  const root = document.documentElement;
  root.dataset.nav = dir;
  let vt;
  try {
    // flushSync: DOM mới phải có ngay trong callback, trình duyệt mới chụp được khung "sau"
    vt = document.startViewTransition(() => { flushSync(update); });
  } catch {
    delete root.dataset.nav;
    return update();
  }
  const done = () => { if (root.dataset.nav === dir) delete root.dataset.nav; };
  vt.finished.then(done, done);
  return undefined;
}
