# Nhật ký thiết kế

Ghi chép tay: làm gì, học được gì, còn thiếu gì. Danh sách thay đổi theo phiên bản nằm ở [CHANGELOG.md](../CHANGELOG.md).
Các số v1, v2... ở đây là lượt thiết kế, không phải số phiên bản phát hành.

## 2026-12-15: skill thiết kế và scroll-spy cho navbar

**Đã làm**
- Thêm skill `impeccable` và `unslop` vào `.claude/skills/` (có credit ở NOTICE.md). `logo-design` (14MB, kèm hơn 1.400 logo thương hiệu) và `ui-ux-pro-max` giữ ở máy, đã vào `.gitignore`.
- Navbar morph: mục đang đọc có `aria-current="location"` (về home: contact.sh; trong trang con: các mục about.js / log.sh / skills.js), tô màu nhấn trong bảng menu.

**Chưa làm**
- Chưa xem bằng mắt (máy chủ build không có trình duyệt); `npm run check` qua.

## 2026-12-10: navbar và chuyển trang

**Đã làm**
- Bỏ viền vàng quanh từng link, thêm icon tự vẽ, viên nền mềm; chuyển trang có thêm scale và blur nhẹ; intro có thêm màn màu nhấn.

**Chưa làm**
- Chỉ xem trên Chromium; chưa thử Safari và điện thoại thật.

## 2026-12-10: changelog tự động

**Đã làm**
- `CHANGELOG.md` theo phiên bản, do release-please cập nhật; nhật ký này chuyển sang `docs/DEVLOG.md`.
- Smoke test mọi route, build Android, rollback bằng input `ref`, Node 24 qua `.nvmrc`, ruleset cho `main`.
- Hook `commit-msg` nhắc viết commit theo Conventional Commits (bật bằng `npm run hooks`).

## 2026-12-10: bộ GitHub Actions đầy đủ (v7)

**Đã làm**
- `ci.yml` (PR và nhánh), `deploy.yml` làm chặt hơn (thêm `check:skins`, quyền tối thiểu, timeout, không giữ token khi checkout, bỏ qua push chỉ sửa tài liệu).
- Mới: CodeQL, dependency review, gitleaks, actionlint + zizmor, Lighthouse CI, release-please, kiểm tra tiêu đề PR, Dependabot (npm + actions, chờ 7 ngày).
- Mọi action bên thứ ba ghim theo SHA (đã tra từng SHA là commit thật).
- Thêm `npm run check`, mẫu PR và issue, `.lighthouseci/` vào `.gitignore`; cập nhật skill `ci-cd-vuong` và README.

**Đã kiểm tra**
- actionlint sạch; zizmor không có lỗi (chế độ offline); gitleaks quét 119 commit không có rò rỉ; `npm run check` qua; Lighthouse chạy thật ở máy: hiệu năng 94, truy cập 96, best-practices 96, SEO 100.

**Chưa làm / cần bạn**
- Chưa chạy trên GitHub thật (deploy Pages, CodeQL, dependency review, release-please). Chưa push vì chưa có quyền ghi từ đây.
- Cần bật trong Settings: Pages source = GitHub Actions; cho phép Actions tạo PR; chọn các check bắt buộc cho `main`.
- Lịch sử commit cũ không theo Conventional Commits nên bản release đầu chỉ xuất hiện sau commit `feat:` / `fix:` đầu tiên.

## 2026-12-10: intro và hero mới (v6)

**Đã làm**
- Intro: một khối đổi hình (chấm, ô vuông, thanh, tên) rồi kéo lên như tấm màn; bấm hoặc Enter để bỏ qua; giảm chuyển động thì chỉ mờ dần.
- Hero tách ra `src/components/home/v2/NewHero.jsx`: chữ trồi lên với khoảng cách thu hẹp dần, từ "things." có khối màu quét qua, dòng tên giải mã một lần, nút chính nam châm có mũi tên tự vẽ khi rê, ánh đèn nhẹ theo chuột, một nét cuộn dọc lặp thưa.
- Nhịp thời gian đặt một chỗ ở `src/config/intro.js`.
- Cập nhật skill `web-design-vuong` (mỗi trang tham khảo + quy tắc choreography, gesture, âm thanh) và README (bảng nguồn tham khảo).

**Đã học**
- prompt-motion: chỉ đạo chuyển động theo beat trên một timeline, nói rõ "nhanh, mượt, không nảy".
- itshover và motion-primitives: icon và hiệu ứng chữ nhỏ, chỉ động khi người dùng chạm vào.
- bencho: nhóm theo cử chỉ; âm thanh tạo bằng Web Audio, mặc định tắt.
- awwwards: một ý lớn mỗi trang, rất ít màu (Arc's Portfolio chỉ có 2 màu), điểm chấm 40% thiết kế / 30% dễ dùng / 20% sáng tạo / 10% nội dung.
- Emil Kowalski: một đầu mối mỗi nhóm chuyển động, không stagger đều, thoát nhanh và đơn giản.

**Đã kiểm tra**
- Build và lint sạch; không tràn ngang ở 1366px và 390px; xem ảnh chụp tối (dark) trên máy tính và điện thoại, và giao diện sáng (light) trên máy tính.

**Chưa làm**
- Chưa chụp light trên điện thoại và các skin khác; chưa thử trên điện thoại thật.
- Chưa ghi hình để xem từng khung chuyển động.

## 2026-12-10: giao diện "mực xanh" (v4)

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

## 2026-12-10: đổi màu mặc định sang vàng + đen (v5)

**Đã làm**
- Skin `zune`: chế độ tối nền đen, nhấn vàng, điểm nổi xanh cyan; chế độ sáng nền vàng, chữ đen, link xanh đậm.
- Nút chính ở hero và dải chữ chạy dùng màu điểm nổi.
- Thêm mục chọn màu vào skill `web-design-vuong`.

**Đã học**
- Quy tắc 60-30-10: khoảng 60% màu chủ đạo, 30% màu phụ, 10% màu nhấn. Đây là gợi ý, không phải luật cứng.
- Màu nhấn phải đọc được trên đúng nền chứa nó: cyan hợp nền đen, không hợp nền vàng.
- Màu mặc định luôn là vàng + đen + một màu nổi bật.

## 2026-12-10: tham khảo thư viện UI và làm intro mới (v6)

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

## 2026-12-10: dựng lại trang chủ (v7)

**Đã làm**
- Trang chủ mới ở `src/components/home/v2/`: hero chữ lớn, lưới project, about + lab, giữ terminal và contact.
- Mỗi phần một kiểu tương tác: chữ hero trượt lên một lần, nút chính hút theo chuột, viền thẻ trượt giữa các project, mũi tên động khi rê.
- Thêm thư viện `motion`. Sau khi áp patch cần chạy `npm install`.

**Đã học**
- Không thư viện nào hợp nhất cho mọi thứ: CSS cho bố cục và hiệu ứng đơn giản, `motion` cho chuyển động theo người dùng.

**Chưa làm**
- Navbar, terminal, contact và các trang about / projects / lab vẫn là bản cũ (chỉ đổi màu, chữ).
- Hero cũ (`HeroReveal`) không còn dùng ở trang chủ nhưng file vẫn giữ.

## 2026-12-10: navbar và trang projects (v8)

**Đã làm**
- Navbar desktop: viên nền màu nổi trượt theo link đang rê hoặc focus.
- Trang projects: khung bo 24px, dòng cao hơn, ẩn số thứ tự; chế độ sáng dùng chữ đen cho tên project.

**Đã học**
- Màu riêng của từng project khó đọc trên nền vàng, nên chế độ sáng phải dùng màu chữ chung.

**Chưa làm**
- Trang about, lab, terminal, contact và menu điện thoại chưa dựng lại.

## 2026-12-10: about, lab, terminal, contact, menu điện thoại (v9)

**Đã làm**
- Thẻ about và lab bo tròn; thẻ lab nâng nhẹ và có viền nhấn khi rê hoặc focus.
- Terminal bo góc, tiêu đề contact lớn hơn, mục trong menu điện thoại cao 48px.
- Chỉ đổi CSS cho skin `zune`, không đổi cấu trúc hay nội dung.

**Chưa làm**
- Chưa kiểm tra bằng mắt trên máy tính và điện thoại.
- Các game bên trong lab giữ nguyên.

## 2026-12-10: xem thử trên trình duyệt (v10)

**Đã làm**
- Chụp trang chủ, projects, about, lab trên Chromium (khung máy tính và 390px). Không thấy lỗi JavaScript hay cuộn ngang.
- Giảm cỡ chữ hero tối thiểu để trên điện thoại không còn rớt thành 3 dòng.

**Đã học**
- Build qua chưa đủ: lỗi xuống dòng chỉ thấy khi nhìn màn hình thật.

**Chưa làm**
- Chưa thử trên Safari / iPhone thật, và chưa thấy phông Bricolage (máy thử không tải được Google Fonts).

## 2026-12-10: tách changelog và thêm skill CI/CD (v11)

**Đã làm**
- Tách nhật ký thiết kế từ README sang `CHANGELOG.md`.
- Thêm skill `ci-cd-vuong` (`.claude/skills/ci-cd-vuong/SKILL.md`), rút từ các repo CI/CD nhiều sao trên GitHub.

**Đã học** (từ README của từng repo, chưa chạy thử từng công cụ)
- Ghim action theo commit SHA thay vì tag: vụ tj-actions/changed-files cho thấy tag có thể bị đổi.
- Quyền tối thiểu trong `permissions:`, không đưa thẳng dữ liệu sự kiện vào `run:`.
- actionlint kiểm cú pháp workflow, zizmor kiểm bảo mật, act chạy thử workflow trên máy.
- Lighthouse CI chặn tụt điểm hiệu năng và a11y ở mỗi PR.
- release-please tạo PR phát hành từ Conventional Commits; semantic-release phát hành ngay mỗi lần merge.

**Chưa làm**
- `deploy.yml` vẫn dùng `actions/checkout@v4` và `setup-node@v4` (bản mới nhất lúc kiểm tra là v7), chưa ghim SHA, chưa chạy actionlint/zizmor.
