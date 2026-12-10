// Hero kiểu mới: rê chuột / chạm để lộ "mặt thứ hai". Hero cũ vẫn còn ở Hero.jsx (đổi 1 dòng import trong App.jsx là quay lại).
import { useEffect, useRef, useState } from 'react';
import './HeroReveal.css';
import { site } from '../../config/site.js';
import { scrollToAnchor } from '../../lib/dom.js';
import { prefersReducedMotion } from '../../lib/env.js';
import { observeVisible } from '../../lib/observe.js';
import { isPaused } from '../../lib/nap.js';

const PHOTO = ''; // ảnh chân dung tách nền: bỏ vào public/ rồi ghi tên file, vd 'portrait.png'

function Face({ name, note }) {
  return (
    <>
      <div className="reveal-name">{name}</div>
      <div className="reveal-face">
        {PHOTO ? (
          <img src={`${import.meta.env.BASE_URL}${PHOTO}`} alt="" />
        ) : (
          <svg viewBox="0 0 300 400">
            <circle cx="150" cy="165" r="68" />
            <path d="M30 400c0-100 55-145 120-145s120 45 120 145z" />
          </svg>
        )}
      </div>
      <div className="reveal-name reveal-outline">{name}</div>
      <div className="reveal-note">{note}</div>
    </>
  );
}

export default function HeroReveal() {
  const root = useRef(null);
  const alt = useRef(null);
  const [full, setFull] = useState(false);
  const fullRef = useRef(full);
  fullRef.current = full;

  useEffect(() => {
    const el = root.current;
    const calm = prefersReducedMotion();
    let x = el.clientWidth * 0.65;
    let y = el.clientHeight * 0.45;
    let tx = x;
    let ty = y;
    let r = 0;
    let last = -Infinity;
    let visible = true;
    let raf = 0;
    const move = (e) => {
      const box = el.getBoundingClientRect();
      tx = e.clientX - box.left;
      ty = e.clientY - box.top;
      last = performance.now();
    };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible || isPaused()) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      const idle = now - last > 2500;
      if (idle && !calm) {
        tx = w * (0.5 + 0.22 * Math.sin(now / 1700));
        ty = h * (0.46 + 0.14 * Math.cos(now / 1300));
      }
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      const goal = fullRef.current ? Math.hypot(w, h) * 1.35 : Math.min(w, h) * (idle ? 0.17 : 0.27);
      r += (goal - r) * (calm ? 1 : 0.08);
      const s = calm ? 0 : now / 500;
      const points = Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        const k = r * (1 + 0.13 * Math.sin(3 * a + s) + 0.08 * Math.sin(5 * a - s * 1.4));
        return `${(x + Math.cos(a) * k).toFixed(1)}px ${(y + Math.sin(a) * k).toFixed(1)}px`;
      });
      alt.current.style.clipPath = `polygon(${points.join(',')})`;
    };
    const offVisible = observeVisible(el, (v) => (visible = v));
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerdown', move);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      offVisible();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerdown', move);
    };
  }, []);

  return (
    <header ref={root} className="hero-full hero-reveal">
      <h1 className="sr-only">{`Hi, I'm ${site.name}, ${site.role}`}</h1>
      <div className="reveal-layer" aria-hidden="true">
        <Face name={site.realName} note="chillax, guys" />
      </div>
      <div ref={alt} className="reveal-layer reveal-alt" aria-hidden="true">
        <Face name={site.name} note="fixing 3am bugs" />
      </div>
      <div className="reveal-intro">
        <p>{site.content.heroIntro}</p>
        <div>
          <button type="button" className="reveal-main" onClick={() => scrollToAnchor('#featured')}>
            View projects
          </button>
          <button type="button" aria-pressed={full} onClick={() => setFull((v) => !v)}>
            3am mode
          </button>
        </div>
      </div>
    </header>
  );
}
