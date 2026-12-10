# zune.dev

Personal portfolio of **Zune**, a website "about me" with a terminal / code-editor look, built with React + Tailwind and hosted on GitHub Pages.

🔗 **Live site:** https://zune-lab.github.io/zune-portfolio/

> `chillax guys. code for fun, ship small weird things.`

---

## About this site

This is where everything about me lives in one place: who I am, what I've been through, what I'm working on, and how to reach me. The whole page "plays" a terminal: section titles are file names (`about.js`, `log.sh`, `projects/`), the journey log is written like `git log`, and there's even a real terminal you can type commands into at the top of the page.

## Why I made it

- **Everything in one place.** My projects are scattered across GitHub and my socials are all different. A single page helps people quickly understand what I do without having to go looking.
- **A place to experiment.** It's also a playground for UI and animation: the flashlight switch, the preloader, card effects, a background that changes with the time of day... things that are hard to fit into a serious project but are a lot of fun to build.
- **A place to look back.** The `log.sh` section records my coding journey, so someday I can look back and see how far I've come.
- **Learning by doing.** I moved the site from plain HTML/CSS/JS to React (Vite) + Tailwind to make it easier to grow and maintain, and to practice organizing a real frontend project.

## Tech and why

| Tech | Why |
|---|---|
| **React 19 + Vite** | Splits the page into small components so changing one thing doesn't break another; Vite makes dev and build very fast. |
| **Tailwind CSS + CSS variables** | Fast to style; theme colors, time-of-day colors and skins live in CSS variables (`src/index.css`, `src/styles/skins/`), so changing a theme doesn't touch any component. |
| **Plain CSS for complex animation** | The 3D flashlight, preloader, wipe effects and so on are hard to express cleanly with utility classes, so they get their own CSS next to each component. |
| **No backend** | Time-based status, `mailto:` feedback and everything else runs in the browser: simple, free, and no visitor data is stored. |
| **GitHub Pages + GitHub Actions** | Free hosting; every push to `main` builds and deploys automatically. |

---

## Skins (whole-site themes)

On top of dark / light, the whole site can switch **skin**: palette, font, corner roundness and background effects all change at once. Press **Ctrl/Cmd + K** (or the little colour chip in the navbar) to open the picker: arrow keys or hover **live-preview** the page, Enter applies it with a circular reveal from where you clicked, Esc cancels. In the terminal: `theme list`, `theme set <name>`, `theme random`, `theme auto`.

- **Editor themes:** dracula, monokai, nord, gruvbox, solarized, catppuccin, tokyo night (several have both a dark and a light variant).
- **Whole-site skins:** crt green, crt amber, game boy, cyberpunk, blueprint, paper, retro os.
- **Secret skins:** matrix and vaporwave, unlocked by playing the games in `/lab` (or the Konami code).
- **auto:** picks a skin by the time of day in the owner's timezone.

A skin that only has one mode (say dracula, dark only) locks the torch switch and remembers your light/dark choice for when you leave it.

How it works: `<html data-skin="..." data-theme="...">`. A skin is one file in `src/styles/skins/<id>.css` (palette, effects, link hover) plus an entry in `src/config/skins.js`; the rest (`src/lib/skin.js`, the picker in `src/components/layout/Skin/`) is generic. `npm run check:skins` verifies text/background contrast for every skin and mode.

## About me

I'm an introvert by default and I get to know people slowly. I like the kind of frontend work where a small detail (an animation, a hover state, a color that changes with the time of day) makes something feel alive. Most of what I build starts as "this would be fun" and ends up shipped.

## Things I've made

| Project | What it is |
|---|---|
| [a-dumb-gift](https://github.com/Zune-lab/a-dumb-gift) | A small gift, hand-coded, runs straight in the browser |
| [symphony](https://github.com/Zune-lab/symphony) | Experiments with sound and interaction on the web |
| [illusion](https://github.com/Zune-lab/illusion) | Playing with visual illusions in pure CSS |
| [le-tot-nghiep](https://github.com/Zune-lab/le-tot-nghiep) | A keepsake page for graduation day |
| [calender](https://github.com/Zune-lab/calender) | A compact little calendar app, built by hand |
| [a-gift-for-u](https://github.com/Zune-lab/a-gift-for-u) | Another gift page, focused on CSS details |

## Find me

- GitHub: [Zune-lab](https://github.com/Zune-lab)
- Discord: [Zune](https://discord.com/users/1537980605940105331)

## Credits

Many of the small effects on the site are inspired by and adapted from [uiverse.io](https://uiverse.io): the flashlight switch, contact button, back-to-top button, scroll arrow and loader.

## License & authorship

© 2026 **Zune** ([@Zune-lab](https://github.com/Zune-lab)).

- **Code** is released under the [MIT License](./LICENSE). You can reuse it, but you **must keep the copyright notice and license text** in any copy.
- **Personal content** (name, signature, texts about me, journey log, links, photos) is **not** licensed for reuse, see [NOTICE.md](./NOTICE.md).
- If you use this as a template, please replace everything personal with your own, and don't present this work as yours.
- Original repository: https://github.com/Zune-lab/zune-portfolio, the commit history there is the record of authorship.

---

## Nhật ký thiết kế

Quy ước: mỗi lần làm gì hoặc học được gì thì ghi thêm vào đây.

### 2026-12-10: giao diện "mực xanh" (v4)

**Đã làm**
- Trước đó (v3): thêm dải chữ chạy dưới hero và `src/styles/redesign.css`.
- Đổi bảng màu skin `zune`: nền trắng lạnh / xanh navy, một màu nhấn xanh mực (`#3340e0` sáng, `#9aa5ff` tối).
- Tiêu đề và tên ở hero dùng Bricolage Grotesque (có tiếng Việt), đoạn văn dùng Inter, terminal và code giữ mono.
- Bỏ số thứ tự mục, thẻ bo 18px với viền bằng bóng mảnh, dải chữ chậm hơn và dừng khi rê chuột.
- Giữ nguyên nội dung, route và các skin khác.

**Đã học** (số liệu từ bài phân tích của bên thứ ba, không phải tài liệu chính thức)
- Linear: nền `#08090a`, màu thương hiệu `#5e6ad2`.
- Vercel: nền `#fafafa`, chữ `#171717`, dùng bóng thay viền.
- Stripe: màu thương hiệu `#533afd`, chữ navy `#061b31`.
- Rút ra: nền trung tính, đúng một màu nhấn, chữ đậm màu thay vì đen tuyền.
- Màu cũ (gần đen + xanh chanh) là kiểu mặc định rất hay gặp ở trang do AI tạo, nên đã bỏ.

**Chưa làm**
- Chưa xem trên trình duyệt thật (máy tính và điện thoại).
- Chưa sửa riêng bố cục từng trang con.

### 2026-12-10: đổi màu mặc định sang vàng + đen (v5)

**Đã làm**
- Skin `zune`: chế độ tối nền đen, nhấn vàng, điểm nổi xanh cyan; chế độ sáng nền vàng, chữ đen, link xanh đậm.
- Nút chính ở hero và dải chữ chạy dùng màu điểm nổi.
- Thêm mục chọn màu vào skill `web-design-vuong`.

**Đã học**
- Quy tắc 60-30-10: khoảng 60% màu chủ đạo, 30% màu phụ, 10% màu nhấn. Đây là gợi ý, không phải luật cứng.
- Màu nhấn phải đọc được trên đúng nền chứa nó: cyan hợp nền đen, không hợp nền vàng.
- Màu mặc định luôn là vàng + đen + một màu nổi bật.

### 2026-12-10: tham khảo thư viện UI và làm intro mới (v6)

**Đã làm**
- Thay 9 ô vuông của preloader bằng intro: ô vuông kéo thành thanh rồi mở ra tên, bấm để bỏ qua.
- Ghi danh sách web tham khảo và quy tắc chuyển động vào skill `web-design-vuong`.

**Đã học** (chủ yếu từ kết quả tìm kiếm và trang giới thiệu, chưa chạy thử từng thư viện)
- prompt-motion.com: bản tốt thường là một vật thể biến hình liên tục, có danh sách hiệu ứng bị cấm.
- itshover: icon động khi rê chuột. motion-primitives: hiệu ứng chữ và tương tác nhỏ.
- Watermelon, Kokonut: cài từng component qua shadcn. bencho: tương tác kéo, bấm, có âm thanh.
- Mỗi trang chỉ nên có một hiệu ứng nổi bật.

**Chưa làm**
- Chưa gắn icon của itshover (cần thêm thư viện `motion`).

### 2026-12-10: dựng lại trang chủ (v7)

**Đã làm**
- Trang chủ mới ở `src/components/home/v2/`: hero chữ lớn, lưới project, about + lab, giữ terminal và contact.
- Mỗi phần một kiểu tương tác: chữ hero trượt lên một lần, nút chính hút theo chuột, viền thẻ trượt giữa các project, mũi tên động khi rê.
- Thêm thư viện `motion`. Sau khi áp patch cần chạy `npm install`.

**Đã học**
- Không thư viện nào hợp nhất cho mọi thứ: CSS cho bố cục và hiệu ứng đơn giản, `motion` cho chuyển động theo người dùng.

**Chưa làm**
- Navbar, terminal, contact và các trang about / projects / lab vẫn là bản cũ (chỉ đổi màu, chữ).
- Hero cũ (`HeroReveal`) không còn dùng ở trang chủ nhưng file vẫn giữ.

### 2026-12-10: navbar và trang projects (v8)

**Đã làm**
- Navbar desktop: viên nền màu nổi trượt theo link đang rê hoặc focus.
- Trang projects: khung bo 24px, dòng cao hơn, ẩn số thứ tự; chế độ sáng dùng chữ đen cho tên project.

**Đã học**
- Màu riêng của từng project khó đọc trên nền vàng, nên chế độ sáng phải dùng màu chữ chung.

**Chưa làm**
- Trang about, lab, terminal, contact và menu điện thoại chưa dựng lại.

### 2026-12-10: about, lab, terminal, contact, menu điện thoại (v9)

**Đã làm**
- Thẻ about và lab bo tròn; thẻ lab nâng nhẹ và có viền nhấn khi rê hoặc focus.
- Terminal bo góc, tiêu đề contact lớn hơn, mục trong menu điện thoại cao 48px.
- Chỉ đổi CSS cho skin `zune`, không đổi cấu trúc hay nội dung.

**Chưa làm**
- Chưa kiểm tra bằng mắt trên máy tính và điện thoại.
- Các game bên trong lab giữ nguyên.

### 2026-12-10: xem thử trên trình duyệt (v10)

**Đã làm**
- Chụp trang chủ, projects, about, lab trên Chromium (khung máy tính và 390px). Không thấy lỗi JavaScript hay cuộn ngang.
- Giảm cỡ chữ hero tối thiểu để trên điện thoại không còn rớt thành 3 dòng.

**Đã học**
- Build qua chưa đủ: lỗi xuống dòng chỉ thấy khi nhìn màn hình thật.

**Chưa làm**
- Chưa thử trên Safari / iPhone thật, và chưa thấy phông Bricolage (máy thử không tải được Google Fonts).
