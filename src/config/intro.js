// Nhịp của lần mở trang (ms). Preloader và hero dùng chung một đồng hồ để hero bắt đầu đúng lúc tấm màn kéo lên.
// Học từ prompt-motion: đạo diễn bằng "beat" trong một file, cảnh không giữ số ma thuật.
export const INTRO = {
  hold: 1400, // thời gian tối thiểu preloader ở lại (chữ đã hiện rõ, đủ đọc tên)
  curtain: 650, // tấm màn kéo lên
  heroStart: 1.55, // giây: chữ hero bắt đầu trồi lên, chồng nhẹ lên đoạn cuối của màn
};
