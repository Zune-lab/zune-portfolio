// Trang chủ mới. Mỗi khối dùng một kiểu tương tác hợp với việc của nó.
import { Suspense, useState } from 'react';
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import './NewHome.css';
import '../../../projects/Projects.css';
import { featured, arts } from '../../../projects/index.js';
import { slugOf } from '../../../projects/slug.js';
import { site } from '../../../config/site.js';
import { aboutBlurb, stack } from '../../../data/profile.js';
import { LAB_ITEMS } from '../../../config/lab-items.js';
import { SECTION_ANCHOR, WRAP } from '../../../config/ui.js';
import PageLink from '../../ui/PageLink.jsx';
import { TerminalSection } from '../HomeSections.jsx';
import Contact from '../Contact.jsx';

// icon mũi tên: chỉ chuyển động khi thẻ cha được rê chuột hoặc focus (ý tưởng từ itshover)
const Arrow = () => (
  <motion.svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"
    variants={{ rest: { x: 0, y: 0 }, on: { x: 4, y: -4 } }}>
    <path d="M6 18 18 6M8 6h10v10" />
  </motion.svg>
);

// nút "nam châm" cho đúng một hành động chính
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
    <motion.a style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={reset} className="nh-cta" {...rest}>
      {children}
    </motion.a>
  );
}

function Hero() {
  const words = ['I', 'make', 'small', 'weird', 'things.'];
  const toWork = (e) => {
    e.preventDefault();
    document.getElementById('featured')?.scrollIntoView({ block: 'start' });
  };
  return (
    <header className={`${WRAP} nh-hero`}>
      <p className="nh-who">{site.realName}, {site.role}</p>
      <h1 aria-label={words.join(' ')}>
        {words.map((w, i) => (
          <span key={w} className="nh-mask" aria-hidden="true">
            <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1.2 + i * 0.07, duration: 0.6, ease: [0.7, 0, 0.2, 1] }}>
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      <p className="nh-intro">{site.content.heroIntro}</p>
      <Magnetic href="#featured" onClick={toWork}>View projects</Magnetic>
    </header>
  );
}

function Work({ onNavigate }) {
  const [on, setOn] = useState(null);
  return (
    <section id="featured" className={SECTION_ANCHOR}>
      <div className={WRAP}>
        <h2 className="nh-title">Things I’ve built</h2>
        <ul className="nh-grid">
          {featured.map((p) => {
            const Art = arts[slugOf(p)];
            return (
              <li key={p.file}>
                <motion.a href={p.href} target="_blank" rel="noreferrer" className="nh-card" initial="rest" animate="rest"
                  whileHover="on" whileFocus="on" onHoverStart={() => setOn(p.file)} onFocus={() => setOn(p.file)}>
                  {on === p.file && <motion.span layoutId="nh-hl" className="nh-hl" transition={{ duration: 0.3 }} />}
                  <div className="nh-art" aria-hidden="true">
                    {Art && <Suspense fallback={null}><Art /></Suspense>}
                  </div>
                  <h3>{p.file} <Arrow /></h3>
                  <p>{p.desc}</p>
                </motion.a>
              </li>
            );
          })}
        </ul>
        <PageLink view="projects" onNavigate={onNavigate} className="nh-more">See all projects</PageLink>
      </div>
    </section>
  );
}

export default function NewHome({ onNavigate }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="nh">
        <Hero />
        <Work onNavigate={onNavigate} />
        <TerminalSection onNavigate={onNavigate} />
        <section id="about-teaser" className={SECTION_ANCHOR}>
          <div className={`${WRAP} nh-duo`}>
            <div>
              <h2 className="nh-title">About me</h2>
              <p>{aboutBlurb}</p>
              <ul className="nh-chips">{stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <PageLink view="about" onNavigate={onNavigate} className="nh-more">Read my story</PageLink>
            </div>
            <div id="lab-teaser">
              <h2 className="nh-title">The lab</h2>
              <p>Tiny games and toys I build just to see if they work.</p>
              <ul className="nh-chips">
                {LAB_ITEMS.map((l) => (
                  <li key={l.slug}><PageLink view={`lab/${l.slug}`} onNavigate={onNavigate} className="">{l.file}</PageLink></li>
                ))}
              </ul>
              <PageLink view="lab" onNavigate={onNavigate} className="nh-more">Open the lab</PageLink>
            </div>
          </div>
        </section>
        <Contact />
      </div>
    </MotionConfig>
  );
}
