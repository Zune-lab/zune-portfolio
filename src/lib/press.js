// Phản hồi khi nhấn cho mọi nút/link chính: co nhẹ trong lúc đang giữ, nhả ra thì về 1 (ease-out nhanh, không nảy).
// Dùng WAAPI trên thuộc tính `scale` riêng (không đụng `transform` đang dùng cho hover/magnetic) và không phụ thuộc
// transition của từng nút, nên một chỗ này phủ được tất cả. Chỉ liệt kê nút KHÔNG tự có hiệu ứng :active (lab-btn, proj-open... đã có sẵn).
import { prefersReducedMotion } from './env.js';

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
// [selector, scale khi nhấn]: nút nhỏ co nhiều hơn, thẻ lớn chỉ co rất nhẹ
const PRESS = [
  ['.btn-31, .btn-contact, .nav-link, .burger, .back-to-top, .scroll-arrow, .skin-btn, .hero-link, .nh-more, .nh-chips a, .mobile-menu-link, .nh-ghost', 0.96],
  ['.nh-card', 0.985],
];

export function startPressFeedback() {
  let active = null;

  const release = () => {
    if (!active) return;
    const { anim } = active;
    active = null;
    anim.onfinish = () => anim.cancel();
    anim.reverse();
  };

  const down = (e) => {
    if (e.button !== 0 || prefersReducedMotion()) return;
    const from = e.target instanceof Element ? e.target : null;
    if (!from) return;
    for (const [sel, scale] of PRESS) {
      const el = from.closest(sel);
      if (!el || el.matches(':disabled, [aria-disabled="true"]')) continue;
      release();
      active = { el, anim: el.animate({ scale: [1, scale] }, { duration: 90, easing: EASE, fill: 'forwards' }) };
      return;
    }
  };

  document.addEventListener('pointerdown', down, { passive: true });
  window.addEventListener('pointerup', release, { passive: true });
  window.addEventListener('pointercancel', release, { passive: true });
  window.addEventListener('blur', release);
  return () => {
    document.removeEventListener('pointerdown', down);
    window.removeEventListener('pointerup', release);
    window.removeEventListener('pointercancel', release);
    window.removeEventListener('blur', release);
    release();
  };
}

// Toạ độ con trỏ lúc vào/ra nút, để lớp màu loang từ đúng chỗ đó (styles/interaction.css).
const aim = (e) => {
  const el = e.target.closest?.('.nh-more, .nh-cta');
  if (!el || el.contains(e.relatedTarget)) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--fx', `${e.clientX - r.left}px`);
  el.style.setProperty('--fy', `${e.clientY - r.top}px`);
};
if (typeof document !== 'undefined') {
  document.addEventListener('pointerover', aim);
  document.addEventListener('pointerout', aim);
}
