// Chuyển từ TSX sang JSX từ motion-primitives "TextRoll" (components/core/text-roll.tsx)
// https://github.com/ibelick/motion-primitives — MIT License, Copyright (c) 2024 ibelick
// Giấy phép đầy đủ: ./motion-primitives.LICENSE
import { motion } from 'motion/react';

const face = { position: 'absolute', left: 0, top: 0, backfaceVisibility: 'hidden' };

export default function TextRoll({ children, duration = 0.45, stagger = 0.035 }) {
  return (
    <span>
      {[...children].map((letter, i) => {
        const c = letter === ' ' ? '\u00A0' : letter;
        return (
          <span key={i} aria-hidden="true" style={{ position: 'relative', display: 'inline-block', perspective: 10000, transformStyle: 'preserve-3d' }}>
            <motion.span style={{ ...face, transformOrigin: '50% 25%' }} initial={{ rotateX: 0 }} animate={{ rotateX: 90 }}
              transition={{ ease: 'easeIn', duration, delay: i * stagger }}>{c}</motion.span>
            <motion.span style={{ ...face, transformOrigin: '50% 100%' }} initial={{ rotateX: 90 }} animate={{ rotateX: 0 }}
              transition={{ ease: 'easeIn', duration, delay: i * stagger + 0.18 }}>{c}</motion.span>
            <span style={{ visibility: 'hidden' }}>{c}</span>
          </span>
        );
      })}
      <span className="sr-only">{children}</span>
    </span>
  );
}
