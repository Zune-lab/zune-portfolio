import { useEffect, useState } from 'react';
import { site } from '../../../config/site.js';
import './Intro.css';
import TextRoll from '../../ui/TextRoll.jsx';

// Màn mở đầu: tên cỡ lớn trượt lên từng ký tự, rồi cả tấm kéo lên. Chỉ ở trang chủ; bấm hoặc gõ phím để bỏ qua.
export default function Intro() {
  const [show, setShow] = useState(() => location.pathname === import.meta.env.BASE_URL && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const skip = () => setShow(false);
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, []);
  if (!show) return null;
  return (
    <div className="intro" aria-hidden="true" onClick={() => setShow(false)} onAnimationEnd={(e) => e.target === e.currentTarget && setShow(false)}>
      <p><TextRoll duration={0.55} stagger={0.06}>{site.handle}</TextRoll></p>
    </div>
  );
}
