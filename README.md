# Trang profile cá nhân · Nguyễn Thị Thùy Dương

Website cá nhân xây bằng **Vue 3 + Vite**, tự deploy lên **GitHub Pages** khi push lên `main`.

🔗 [https://thuyduongnt97.github.io](https://thuyduongnt97.github.io)

## Chạy local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build production → dist/
npm run preview   # xem thử bản build
npm test          # kiểm tra nội dung trang khớp CV
npm run cv:pdf    # xuất 2 bản PDF (mỗi bản 2 trang A4): cv-thuyduong.pdf và cv-thuyduong-en.pdf
npm run og:image  # xuất public/og-image.png (1200×630) từ scripts/og-image.html
```

Cần Node.js 22 LTS. Hai lệnh `cv:pdf` và `og:image` cần Edge hoặc Chrome (hoặc đặt biến `CV_BROWSER`).

## Cập nhật nội dung

CV gốc là [`public/cv-thuyduong.html`](public/cv-thuyduong.html), bản tiếng Anh cùng nội dung là [`public/cv-thuyduong-en.html`](public/cv-thuyduong-en.html). Toàn bộ nội dung trang profile nằm trong một file: [`src/data/cv.js`](src/data/cv.js). Mọi chuỗi hiển thị có dạng `{ vi, en }`.

| Export | Nội dung |
|---|---|
| `person` | Tên, chức danh, liên hệ, link CV, tiêu đề và tóm tắt ở Hero |
| `stats` | Dải số liệu (số để chạy hiệu ứng đếm, tiền tố/hậu tố, nhãn) |
| `projects` | 6 case study: thời gian, vai trò, số liệu chính, gạch đầu dòng, stack, link, hình minh họa |
| `otherProjects` | Các dự án nhỏ |
| `timeline` | Mốc hành trình, **mới nhất trước** (`kind`: `ship`, `role`, `award`) |
| `skills`, `workStyle`, `education`, `awards` | Kỹ năng, cách làm việc, học vấn, giải thưởng |
| `seo` | Title, meta description, Open Graph, JSON-LD (chèn khi build qua `vite.config.js`) |

Khi sửa CV:

1. Sửa `public/cv-thuyduong.html` và `public/cv-thuyduong-en.html`, chạy `npm run cv:pdf`. Script báo lỗi nếu bản nào tràn khỏi 2 trang A4.
2. Sửa `src/data/cv.js` cho khớp. Mỗi dự án có `cvFacts`: các con số và cụm từ phải xuất hiện nguyên văn trong CV.
3. Chạy `npm test`. Test báo lỗi nếu số liệu trên trang không còn trong CV, thiếu bản dịch, thiếu ảnh, hoặc timeline sai thứ tự.
4. Nếu số liệu nổi bật thay đổi, sửa `scripts/og-image.html` rồi chạy `npm run og:image`.

### Hình minh họa dự án

`visual` của mỗi dự án:

- `phone`: ảnh dashboard web kèm huy hiệu app mobile (Shortlink).
- `screens`: ảnh chụp thật xếp chồng, bấm để phóng to. Đặt ảnh trong `public/images/screen/` rồi thêm vào `screens`.
- `ab`, `boxes`: sơ đồ minh họa vẽ bằng CSS cho dự án chưa có ảnh công khai. Không ghi số liệu giả trong sơ đồ.

Mockup điện thoại ở Hero (`src/components/site/PhoneMockup.vue`) theo màu và tab của app ShortLink Mobile thật, nhưng không hiển thị số liệu.

## Cấu trúc

```text
src/
├── App.vue                     # Thứ tự các section
├── data/cv.js                  # Nội dung (nguồn duy nhất)
├── components/site/            # Nav, Hero, Stats, Projects, Journey, Skills, About, Contact, Lightbox
├── composables/                # useLocale (VI/EN), useTheme (sáng/tối), useCountUp, useLightbox, reveal
└── assets/style.css            # Design token và style dùng chung
tests/cv-sync.test.js           # Kiểm tra trang khớp CV
```

Giao diện mặc định tối, nhớ lựa chọn sáng/tối và VI/EN của người xem trong `localStorage`. Hiệu ứng chuyển động tắt khi người xem bật "giảm chuyển động".
