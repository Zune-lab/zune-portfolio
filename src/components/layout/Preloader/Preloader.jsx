import { useEffect, useState } from 'react';
import './Preloader.css';
import { site } from '../../../config/site.js';
import { INTRO } from '../../../config/intro.js';

// Intro "một vật thể không cắt cảnh": chấm -> ô vuông -> thanh -> tên, rồi cả tấm kéo lên để lộ hero.
// Bấm (hoặc Enter/Space khi đang focus) để bỏ qua. Giảm chuyển động: không có hoạt cảnh, chỉ hiện tên rồi mở.
export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((resolve) => timers.push(setTimeout(resolve, ms)));
    const minDelay = wait(INTRO.hold);
    let onLoad = null;
    const pageLoad = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve();
      else {
        onLoad = resolve;
        window.addEventListener('load', onLoad, { once: true });
      }
    });
    // Không chờ vô hạn: nếu 1 resource (vd Google Fonts) treo thì vẫn mở site sau 4s.
    const maxWait = wait(4000);

    Promise.all([minDelay, Promise.race([pageLoad, maxWait])]).then(() => {
      if (cancelled) return;
      setHidden(true);
      timers.push(setTimeout(() => setRemoved(true), INTRO.curtain + 50));
    });
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      if (onLoad) window.removeEventListener('load', onLoad);
    };
  }, []);

  if (removed) return null;

  const skip = () => setRemoved(true);
  return (
    <div
      id="preloader"
      role="button"
      tabIndex={0}
      aria-label={`Loading ${site.handle}. Press to skip`}
      onClick={skip}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && skip()}
      className={`fixed inset-0 z-[999] bg-bg flex flex-col items-center justify-center ${hidden ? 'hide' : ''}`}
    >
      <div className="intro-bar" aria-hidden="true">
        <span>{site.name}</span>
      </div>
    </div>
  );
}
