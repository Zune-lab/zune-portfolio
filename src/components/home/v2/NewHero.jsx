// Hero của trang chủ. Ý tưởng lấy từ: prompt-motion (đạo diễn theo beat, không nảy), motion-primitives (text scramble, magnetic),
// itshover (icon chỉ chuyển động khi rê/focus), choreograph của Emil Kowalski (1 đầu mối, stagger thu hẹp dần, thoát nhanh).
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { site } from '../../../config/site.js';
import { useLifted } from '../../../lib/intro.js';
import { WRAP } from '../../../config/ui.js';
import './NewHero.css';

const WORDS = ['I', 'make', 'small', 'weird', 'things.'];
const LEAD = WORDS.length - 1; // "things." là đầu mối: trồi lên sau cùng, đứng lâu nhất, có khối màu
// khoảng cách giữa các chữ thu hẹp dần (không đều như metronome): tổng ~0.3s
const STEP = [0, 0.09, 0.165, 0.225, 0.27];
const EASE = [0.7, 0, 0.2, 1];

// Chữ "giải mã" một lần khi tải (text-scramble của motion-primitives). Font hiển thị không mono nên chỉ đổi ký tự cùng loại,
// và khung có min-height để không giật layout. Giảm chuyển động: hiện thẳng.
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz,.';
function useScrambleOnce(final, delayMs) {
  const calm = useReducedMotion();
  const [text, setText] = useState(calm ? final : '');
  useEffect(() => {
    if (calm || delayMs === null) return undefined;
    let raf = 0;
    const timer = setTimeout(() => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / 650, 1);
        const fixed = Math.floor(p * final.length);
        setText([...final].map((c, i) => (c === ' ' || i < fixed ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''));
        if (p < 1) raf = requestAnimationFrame(tick);
        else setText(final);
      };
      raf = requestAnimationFrame(tick);
    }, delayMs);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [final, delayMs, calm]);
  return text;
}

// nút "nam châm" cho đúng một hành động chính; icon mũi tên tự vẽ lại khi rê/focus (kiểu itshover)
function Magnetic({ children, ...rest }) {
  const calm = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 22 });
  const sy = useSpring(y, { stiffness: 220, damping: 22 });
  const move = (e) => {
    if (calm || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.a style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={reset} className="nh-cta" initial="rest" whileHover="on" whileFocus="on"
      whileTap={calm ? undefined : { scale: 0.97, transition: { duration: 0.1, ease: [0.23, 1, 0.32, 1] } }} {...rest}>
      <span>{children}</span>
      <motion.svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true"
        variants={{ rest: { y: 0 }, on: { y: [0, 5, 0] } }} transition={{ duration: 0.5, ease: EASE }}>
        <path d="M12 4v15M6 13l6 6 6-6" />
      </motion.svg>
    </motion.a>
  );
}

export default function NewHero() {
  const ready = useLifted(); // chờ màn intro kéo; quay về home thì true sẵn
  const start = 0.3;
  const who = useScrambleOnce(`${site.realName}, ${site.role}`, ready ? (start - 0.1) * 1000 : null);
  const rootRef = useRef(null);
  const glowRef = useRef(null);

  // ánh đèn nhẹ theo con trỏ phía sau chữ (spotlight): chỉ chuột, chỉ ghi biến CSS (không render lại React)
  useEffect(() => {
    const el = rootRef.current;
    const glow = glowRef.current;
    if (!el || !glow || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // toạ độ tính theo chính lớp ánh đèn (rộng hơn khung hero) để vệt sáng không bị cắt ở mép khung
        const r = glow.getBoundingClientRect();
        el.style.setProperty('--sx', `${e.clientX - r.left}px`);
        el.style.setProperty('--sy', `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => { el.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  const toWork = (e) => {
    e.preventDefault();
    document.getElementById('featured')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  return (
    <header ref={rootRef} className={`${WRAP} nh-hero`}>
      <span ref={glowRef} className="nh-glow" aria-hidden="true" />
      <p className="nh-who" aria-label={`${site.realName}, ${site.role}`}>
        <span aria-hidden="true">{who || '\u00a0'}</span>
      </p>

      <h1 aria-label={WORDS.join(' ')}>
        {WORDS.map((w, i) => (
          <span key={w} className={`nh-mask${i === LEAD ? ' nh-lead' : ''}`} aria-hidden="true">
            {i === LEAD && (
              <motion.i className="nh-block" initial={{ scaleX: 0 }} animate={{ scaleX: ready ? 1 : 0 }}
                transition={{ delay: start + STEP[i] + 0.2, duration: 0.55, ease: EASE }} />
            )}
            <motion.span initial={{ y: '150%' }} animate={{ y: ready ? 0 : '110%' }}
              transition={{ delay: start + STEP[i], duration: i === LEAD ? 0.7 : 0.6, ease: EASE }}>
              {w}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.p className="nh-intro" initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: start + 0.45, duration: 0.5, ease: EASE }}>
        {site.content.heroIntro}
      </motion.p>

      <motion.div className="nh-actions" initial={{ opacity: 0, y: 8 }} animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: start + 0.6, duration: 0.5, ease: EASE }}>
        <Magnetic href="#featured" onClick={toWork}>View projects</Magnetic>
        <a className="nh-ghost" href="#contact"><span>Say hi</span></a>
      </motion.div>

      <motion.span className="nh-scroll" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: start + 1.1, duration: 0.6 }} />
    </header>
  );
}
