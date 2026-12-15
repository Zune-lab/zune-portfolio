import ThemeToggleTorch from '../ThemeToggleTorch/ThemeToggleTorch.jsx';
import SkinButton from '../Skin/SkinButton.jsx';
import ScrollArrow from '../ScrollArrow/ScrollArrow.jsx';
import { CONTACT, PAGES, topOf } from '../../../config/pages.js';
import { pathOf } from '../../../lib/paths.js';
import { isPlainClick, scrollToAnchor } from '../../../lib/dom.js';
import './Navbar.css';
import { site } from '../../../config/site.js';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './MorphNav.css';
import TextRoll from '../../ui/TextRoll.jsx';
import { WRAP } from '../../../config/ui.js';
import useScrollSpy from '../../../lib/useScrollSpy.js';

// Không còn hàng nút: một khối duy nhất đổi hình. Đầu trang = viên có tên; cuộn xuống = nút tròn; bấm = bảng chữ lớn.
// ngăn xếp các "view" đã ghé qua, chỉ để phục vụ nút back (cd .. / mũi tên
// mép trái). Stack chỉ được cập nhật khi `view` thật sự đổi (effect bên dưới), nên
// các trường hợp view không đổi (bấm back lúc đang ở home, App huỷ lượt chuyển...) không
// để lại cờ "bỏ qua" treo sang lần chuyển trang kế tiếp như trước.
//  - view trùng phần tử ngay dưới đỉnh stack -> là lùi 1 bước (kể cả nút Back của trình duyệt): pop
//  - về home -> xoá sạch stack
//  - view con (vd lab/snake) -> đảm bảo trang cha nằm ngay dưới; đổi giữa các view con cùng cha thì thay đỉnh
//  - còn lại -> push
function useViewHistory(view, onNavigate) {
  const historyRef = useRef(['home']);

  useEffect(() => {
    const stack = historyRef.current;
    if (view === 'home') historyRef.current = ['home'];
    else if (stack[stack.length - 2] === view) stack.pop();
    else if (stack[stack.length - 1] !== view) {
      // view con (vd lab/snake): luôn có trang cha (lab) ngay dưới nó, để `cd ..` về lưới chứ không nhảy thẳng ra home.
      // Đổi qua lại giữa các view con cùng cha (prev/next, random) thì thay đỉnh stack, không chất thêm.
      const parent = topOf(view);
      const top = stack[stack.length - 1];
      if (parent === view) stack.push(view);
      else if (topOf(top) === parent && top !== parent) stack[stack.length - 1] = view;
      else {
        if (top !== parent) stack.push(parent);
        stack.push(view);
      }
    }
  }, [view]);

  const goBack = () => {
    const stack = historyRef.current;
    const target = stack.length > 1 ? stack[stack.length - 2] : 'home';
    // App ghi `from` (view trước đó) vào history.state mỗi lần pushState. Nếu mục lịch sử
    // liền trước đúng là đích thì lùi thật bằng history.back(), không chất thêm mục mới
    // (tránh vòng lặp lab/snake -> cd .. -> lab -> Back lại về snake).
    if (history.state?.from === target) history.back();
    else onNavigate(target);
  };

  // về thẳng trang chính, bỏ qua mọi trang đã ghé (khác goBack chỉ lùi 1 bước)
  const goHome = () => onNavigate('home');

  return { goBack, goHome };
}

export default function Navbar({ theme, onToggleTheme, onOpenSkins, view, onNavigate }) {
  const inTab = view !== 'home';
  const top = view.split('/')[0];
  const { goBack, goHome } = useViewHistory(view, onNavigate);
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  const calm = useReducedMotion();
  const [roll, setRoll] = useState({});
  const [hl, setHl] = useState(null); // mục đang được rê/focus
  const replay = (key) => setRoll((r) => ({ ...r, [key]: (r[key] || 0) + 1 }));
  const box = useRef(null);
  const toggle = useRef(null);
  const page = PAGES.find((p) => p.id === top);
  // "bạn đang ở đây": mục anchor của trang con (about.js / log.sh / skills.js), hoặc contact.sh khi đứng ở home và đã cuộn tới
  const spyIds = inTab ? (page?.sub || []).filter((s) => s.href?.startsWith('#')).map((s) => s.href.slice(1)) : [CONTACT.id];
  const here = useScrollSpy(spyIds, `${view}|${spyIds.join(',')}`);

  useEffect(() => setOpen(false), [view]);
  useEffect(() => {
    document.documentElement.dataset.nav = 'hidden'; // thanh tiến độ cuộn nằm sát mép trên
    const onScroll = () => setSmall(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => !box.current.contains(e.target) && setOpen(false);
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current.focus(); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const go = (fn) => (e) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    setOpen(false);
    fn();
  };
  const links = [
    { key: 'home', label: 'home', href: pathOf('home'), run: goHome },
    ...PAGES.map((p) => ({ key: p.id, label: p.label, href: pathOf(p.id), run: () => onNavigate(p.id) })),
    { key: 'contact', label: CONTACT.label, href: pathOf('home') + CONTACT.href,
      run: () => (inTab ? onNavigate('home', CONTACT.href) : scrollToAnchor(CONTACT.href)) },
  ];
  const mini = small && !open;
  const width = mini ? 56 : '100%';

  return (
    <>
      <nav className={`${WRAP} mn`} aria-label="Main">
        <motion.div ref={box} className={`mn-box ${open ? 'is-open' : ''} ${small || open ? 'is-solid' : ''}`} initial={false}
          animate={{ width, borderRadius: open ? 24 : 28 }}
          transition={calm ? { duration: 0 } : { duration: 0.5, ease: [0.7, 0, 0.2, 1] }}>
          <div className="mn-bar">
            {!mini && (
              <a className="mn-brand" href={pathOf('home')} onClick={go(goHome)} onPointerEnter={() => replay('brand')}>
                {roll.brand && !calm ? <TextRoll key={roll.brand}>{site.handle}</TextRoll> : site.handle}
              </a>
            )}
            <button ref={toggle} type="button" className="mn-toggle" aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              <i /><i />
            </button>
          </div>
          <motion.div className="mn-panel" initial={false} animate={{ height: open ? 'auto' : 0 }} inert={!open}
            transition={calm ? { duration: 0 } : { duration: 0.5, ease: [0.7, 0, 0.2, 1] }}>
            <ul className="mn-links" onPointerLeave={() => setHl(null)} onBlur={() => setHl(null)}>
              {links.map((l, i) => (
                <li key={l.key} style={{ '--i': i }}>
                  {/* khối nền trượt: chuyển từ motion-primitives "AnimatedBackground" (MIT, (c) 2024 ibelick, ../../ui/motion-primitives.LICENSE) */}
                  {open && hl === l.key && (
                    <motion.span layoutId="mn-hl" className="mn-hl" aria-hidden="true"
                      transition={calm ? { duration: 0 } : { type: 'spring', bounce: 0.15, duration: 0.45 }} />
                  )}
                  <a href={l.href} onClick={go(l.run)} aria-current={l.key === top ? 'page' : (l.key === 'contact' && here === CONTACT.id ? 'location' : undefined)}
                    onPointerEnter={() => { setHl(l.key); replay(l.key); }}
                    onFocus={() => { setHl(l.key); replay(l.key); }}>
                    {roll[l.key] && !calm ? <TextRoll key={roll[l.key]}>{l.label}</TextRoll> : l.label}
                  </a>
                </li>
              ))}
            </ul>
            {page?.sub?.length > 0 && (
              <div className="mn-sub">
                {page.sub.map((s) => (
                  <a key={s.href} href={s.href} aria-current={here && s.href === `#${here}` ? 'location' : undefined} onClick={go(() => (s.view ? onNavigate(s.view) : scrollToAnchor(s.href)))}>{s.label}</a>
                ))}
              </div>
            )}
            <div className="mn-tools">
              <SkinButton variant="icon" onClick={() => { setOpen(false); onOpenSkins(); }} />
              <ThemeToggleTorch theme={theme} onToggle={onToggleTheme} />
            </div>
          </motion.div>
        </motion.div>
      </nav>
      {inTab && (
        <div aria-hidden="true" className="edge-back-zone group hidden xl:flex items-center fixed left-0 top-[var(--nav-h)] bottom-0 w-16 z-40">
          <div className="pl-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ScrollArrow ariaLabel="Go back" onClick={goBack} tabIndex={-1} />
          </div>
        </div>
      )}
    </>
  );
}
