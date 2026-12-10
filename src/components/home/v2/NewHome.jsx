// Trang chủ mới. Mỗi khối dùng một kiểu tương tác hợp với việc của nó.
import { Suspense, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import './NewHome.css';
import NewHero from './NewHero.jsx';
import '../../../projects/Projects.css';
import { featured, arts } from '../../../projects/index.js';
import { slugOf } from '../../../projects/slug.js';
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
        <PageLink view="projects" onNavigate={onNavigate} className="nh-more">
          See all projects
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
        </PageLink>
      </div>
    </section>
  );
}

export default function NewHome({ onNavigate }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="nh">
        <NewHero />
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
