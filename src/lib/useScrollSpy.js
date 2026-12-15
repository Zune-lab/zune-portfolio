import { useEffect, useState } from 'react';

// Mục nào (trong danh sách id) đang ở "vạch đọc" của màn hình: vạch nằm dưới navbar một đoạn bằng 35% chiều cao khung nhìn.
// Trả về id của mục cuối cùng đã chạm vạch, hoặc null khi chưa tới mục nào (đang ở đầu trang).
// Tìm lại phần tử ở MỖI lần đo (vài id, rất rẻ) vì trang con nạp lười: lúc effect chạy mục có thể chưa có trong DOM.
// `key` đổi (đổi trang / danh sách id) thì đo lại. Chỉ lắng nghe scroll + resize (passive, 1 lần/khung hình), không dựng observer.
const LINE = 0.35;

export default function useScrollSpy(ids, key) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!ids.length) {
      setActive(null);
      return undefined;
    }
    let raf = 0;
    const measure = () => {
      raf = 0;
      const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) * 16 || 56;
      const line = navH + window.innerHeight * LINE;
      let cur = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      // chạm đáy trang: mục cuối luôn tính là đang đọc (mục ngắn ở cuối trang sẽ không bao giờ lên tới vạch)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && window.scrollY > 0) {
        const last = [...ids].reverse().find((id) => document.getElementById(id));
        if (last) cur = last;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` là dạng chuỗi của `ids`: đổi nội dung mới đo lại, đổi tham chiếu mảng thì không
  }, [key]);

  return active;
}
