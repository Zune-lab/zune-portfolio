import { useEffect, useRef } from 'react';
import './DotField.css';

// Nền chấm có vật lý (chỉ skin zune): con trỏ đẩy chấm ra và làm sáng, bấm tạo sóng lan, thả ra thì đàn hồi về.
// Ý tưởng từ Dot Grid / Dot Field của React Bits, viết lại, không chép code. Đứng yên thì ngừng vẽ.
const GAP = 28;
const REACH = 150;

export default function DotField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const root = document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dots = [], waves = [], frame = 0, base = '', hot = '';
    const mouse = { x: -999, y: -999 };
    // intro: các chấm sáng thành chữ "zune" rồi một sóng thổi tan về nền. Chỉ ở trang chủ skin zune; bấm/gõ phím là bỏ qua.
    let intro = !still.matches && root.dataset.skin === 'zune' && location.pathname === import.meta.env.BASE_URL ? performance.now() : 0;
    const endIntro = () => {
      if (!intro) return;
      intro = 0;
      waves.push({ x: window.innerWidth / 2, y: window.innerHeight / 2, t: performance.now() });
      wake();
    };

    const draw = (now) => {
      frame = 0;
      let moving = false;
      if (intro && now - intro > 1500) endIntro();
      waves = waves.filter((w) => now - w.t < 900);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const d of dots) {
        const dx = d.x + d.ox - mouse.x, dy = d.y + d.oy - mouse.y;
        const dist = Math.hypot(dx, dy) || 1;
        const near = Math.max(0, 1 - dist / REACH);
        if (!still.matches) {
          let fx = (dx / dist) * near * 2.4, fy = (dy / dist) * near * 2.4;
          for (const w of waves) {
            const wx = d.x - w.x, wy = d.y - w.y, r = Math.hypot(wx, wy) || 1;
            if (Math.abs(r - (now - w.t) * 0.7) < 30) { fx += (wx / r) * 2.5; fy += (wy / r) * 2.5; }
          }
          d.vx = (d.vx + fx - d.ox * 0.06) * 0.86;
          d.vy = (d.vy + fy - d.oy * 0.06) * 0.86;
          d.ox += d.vx; d.oy += d.vy;
          if (Math.abs(d.vx) + Math.abs(d.vy) > 0.03) moving = true;
        }
        const on = intro && d.lit && now - intro > (d.x / window.innerWidth) * 600;
        const glow = on ? 1 : Math.min(1, near + Math.hypot(d.ox, d.oy) / 18);
        ctx.globalAlpha = 0.16 + glow * 0.8;
        ctx.fillStyle = glow > 0.12 ? hot : base;
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, on ? 7 : 1.2 + glow * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      if (moving || waves.length || intro) wake();
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };

    const colors = () => {
      const css = getComputedStyle(root);
      base = css.getPropertyValue('--text').trim();
      hot = css.getPropertyValue('--amber').trim();
      wake();
    };
    const size = () => {
      const w = window.innerWidth, h = window.innerHeight, k = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * k; canvas.height = h * k;
      ctx.setTransform(k, 0, 0, k, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y, ox: 0, oy: 0, vx: 0, vy: 0 });
      if (intro) {
        const t = document.createElement('canvas');
        t.width = w; t.height = h;
        const c = t.getContext('2d', { willReadFrequently: true });
        c.font = `900 ${Math.min(w * 0.4, 360)}px system-ui, sans-serif`;
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('zune', w / 2, h / 2);
        const a = c.getImageData(0, 0, w, h).data;
        for (const p of dots) p.lit = a[(Math.floor(p.y) * w + Math.floor(p.x)) * 4 + 3] > 128;
      }
      wake();
    };
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; wake(); };
    const leave = () => { mouse.x = mouse.y = -999; wake(); };
    const down = (e) => { endIntro(); if (!still.matches) { waves.push({ x: e.clientX, y: e.clientY, t: performance.now() }); wake(); } };

    const watch = new MutationObserver(colors);
    watch.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-skin'] });
    colors(); size();
    const events = [['resize', size], ['pointermove', move], ['pointerdown', down], ['pointerup', (e) => e.pointerType !== 'mouse' && leave()], ['pointercancel', leave], ['blur', leave], ['keydown', endIntro]];
    events.forEach(([n, f]) => window.addEventListener(n, f, { passive: true }));
    document.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      events.forEach(([n, f]) => window.removeEventListener(n, f));
      document.removeEventListener('mouseleave', leave);
    };
  }, []);
  return <canvas ref={ref} className="dot-field" aria-hidden="true" />;
}
