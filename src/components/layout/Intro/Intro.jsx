import { useEffect, useRef, useState } from 'react';
import { site } from '../../../config/site.js';
import './Intro.css';
import { liftIntro, playsIntro } from '../../../lib/intro.js';
import TextRoll from '../../ui/TextRoll.jsx';

// Màn mở đầu: tên cỡ lớn trượt lên từng ký tự, rồi cả tấm kéo lên. Chỉ ở trang chủ; bấm hoặc gõ phím để bỏ qua.
export default function Intro() {
  const [show, setShow] = useState(playsIntro);
  const el = useRef(null);
  // bỏ qua = tua tới đoạn kéo màn (không cắt cái rụp)
  const skip = () => el.current?.getAnimations().forEach((an) => { if (an.currentTime < 1300) an.currentTime = 1300; });
  useEffect(() => {
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, []);
  if (!show) return null;
  return (
    <div className="intro" aria-hidden="true" ref={el} onClick={skip}
      onAnimationStart={(e) => e.target === e.currentTarget && liftIntro()} onAnimationEnd={(e) => e.target === e.currentTarget && setShow(false)}>
      <p><TextRoll duration={0.55} stagger={0.06}>{site.handle}</TextRoll></p>
    </div>
  );
}
