import './Socials.css';
import { socials } from '../../../data/socials.js';

function SocialButton({ name, href, brand, viewBox, path }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={name}
      className="social-icon relative flex flex-col items-center gap-2.5 w-[76px]"
    >
      <span className="social-btn relative flex items-center justify-center w-[52px] h-[52px] rounded-[10px] transition-transform duration-300">
        <span className="social-btn-icon relative z-10 flex items-center justify-center w-full h-full rounded-[11px] border text-white">
          <svg viewBox={viewBox} className="w-[22px] h-[22px]" fill="currentColor">
            <path d={path} />
          </svg>
        </span>
        <span className="social-btn-bg absolute inset-0 z-0 rounded-[11px] pointer-events-none" style={{ background: brand }} />
      </span>
      <span className="social-label font-mono text-xs text-dim">{name}</span>
    </a>
  );
}

export default function Socials() {
  return (
    <div>
      <p className="font-mono text-[12.5px] text-dim mb-5">// or find me elsewhere</p>
      <div className="flex flex-wrap gap-x-2 gap-y-6">
        {socials.map((s) => (
          <SocialButton key={s.name} {...s} />
        ))}
      </div>
    </div>
  );
}
