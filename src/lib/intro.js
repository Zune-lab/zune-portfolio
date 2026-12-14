// Tín hiệu "màn intro bắt đầu kéo lên", dùng chung cho Intro, hero và navbar (qua html[data-intro]).
import { useSyncExternalStore } from 'react';

export const playsIntro = location.pathname === import.meta.env.BASE_URL && !matchMedia('(prefers-reduced-motion: reduce)').matches;
let lifted = !playsIntro;
if (!lifted) document.documentElement.dataset.intro = '';
const subs = new Set();

export function liftIntro() {
  if (lifted) return;
  lifted = true;
  delete document.documentElement.dataset.intro;
  subs.forEach((f) => f());
}

const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
export const useLifted = () => useSyncExternalStore(subscribe, () => lifted);
