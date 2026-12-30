// =====================================================================
//  NGUỒN DỮ LIỆU DUY NHẤT CỦA TRANG PROFILE
//  Nội dung bám sát public/cv-thuyduong.html. Khi sửa CV, sửa cả file này;
//  tests/cv-sync.test.js kiểm tra các số liệu trong `cvFacts` có mặt trong CV.
//  Mọi chuỗi hiển thị có dạng { vi, en }.
// =====================================================================

const base = import.meta.env?.BASE_URL ?? '/'

export const person = {
  name: 'Nguyễn Thị Thùy Dương',
  nameEn: 'Nguyen Thi Thuy Duong',
  initials: 'TD',
  role: { vi: 'Fullstack Software Engineer', en: 'Fullstack Software Engineer' },
  stackLine: 'PHP/Laravel · Vue.js',
  location: { vi: 'Hà Nội, Việt Nam', en: 'Hanoi, Vietnam' },
  email: 'duongthuynt97@gmail.com',
  phone: '(+84) 983 688 206',
  phoneHref: 'tel:+84983688206',
  website: 'https://thuyduongnt97.github.io/',
  github: 'https://github.com/thuyduongnt97',
  // CV theo ngôn ngữ đang xem: bản tiếng Việt và bản tiếng Anh có cùng nội dung.
  cvPdf: { vi: `${base}cv-thuyduong.pdf`, en: `${base}cv-thuyduong-en.pdf` },
  cvHtml: { vi: `${base}cv-thuyduong.html`, en: `${base}cv-thuyduong-en.html` },
  cvFileName: { vi: 'NguyenThiThuyDuong_SoftwareEngineer.pdf', en: 'NguyenThiThuyDuong_SoftwareEngineer_EN.pdf' },
  headline: {
    vi: 'Mình xây sản phẩm từ cơ sở dữ liệu, API đến giao diện Web và Mobile.',
    en: 'I build products end to end, from the database and API to web and mobile interfaces.',
  },
  summary: {
    vi: '7+ năm tại VCCorp. Xây từ đầu CMS cho nền tảng A/B Testing (kết nối API backend), quản lý 309 box quảng cáo trên 40 trang báo, giảm 92% dung lượng dữ liệu bản đồ cho 2 cổng thông tin Nhà nước, và làm app ShortLink (React Native, có AI hỗ trợ) trong 3 tuần.',
    en: '7+ years at VCCorp. Built from scratch the CMS for an A/B testing platform (integrated with backend APIs), managing 309 ad widgets across 40 news sites, cut map data by 92% for two government portals, and shipped a ShortLink app (React Native, AI-assisted) in 3 weeks.',
  },
}

/** Số liệu nổi bật; `value` là số để chạy hiệu ứng đếm. */
export const stats = [
  { id: 'years', value: 7, suffix: '+', label: { vi: 'năm làm sản phẩm tại VCCorp', en: 'years building products at VCCorp' } },
  { id: 'widgets', value: 309, suffix: '', label: { vi: 'box quảng cáo trên 40 trang báo', en: 'ad widgets across 40 news sites' } },
  { id: 'geojson', value: 92, prefix: '−', suffix: '%', label: { vi: 'dung lượng GeoJSON (33 MB → 2,5 MB)', en: 'GeoJSON size (33 MB → 2.5 MB)' } },
  { id: 'clicks', value: 2, suffix: 'M+', label: { vi: 'lượt click/tài khoản trên dashboard', en: 'clicks per account in analytics' } },
  { id: 'boxes', value: 30, suffix: '+', label: { vi: 'box chiến dịch Svelte (PC & mobile)', en: 'Svelte campaign boxes (PC & mobile)' } },
  { id: 'awards', value: 3, suffix: '×', label: { vi: 'Nhân viên Xuất sắc (2022, 2023, 2025)', en: 'Outstanding Employee (2022, 2023, 2025)' } },
]

/**
 * Dự án tiêu biểu, theo thứ tự trong CV.
 * visual: 'phone' | 'ab' | 'boxes' | 'cms' | 'screens'
 */
export const projects = [
  {
    id: 'shortlink',
    period: { vi: '2019 – Nay', en: '2019 – Present' },
    kicker: { vi: 'Web + Mobile · Phát triển chính', en: 'Web + Mobile · Main developer' },
    title: { vi: 'Hệ sinh thái Dynamic QR & Shortlink', en: 'Dynamic QR & Shortlink Platform' },
    product: 'short.bizfly.vn',
    metric: { value: '3 tuần', valueEn: '3 weeks', label: { vi: 'để ra mắt app React Native', en: 'to ship the React Native app' } },
    stack: ['React Native', 'Expo', 'TypeScript', 'OAuth 2.0 + PKCE', 'Laravel', 'MySQL', 'Redis', 'Queue'],
    bullets: {
      vi: [
        'Phụ trách app ShortLink Mobile bằng React Native + TypeScript trong 3 tuần (12/2026), dùng AI coding để tăng tốc: dashboard biểu đồ click, quản lý link, tạo link kèm mã QR, báo cáo chiến dịch; APK Android build qua EAS đã phát hành nghiệm thu nội bộ.',
        'Xây <strong>Mobile API trên Laravel</strong> và đăng nhập Bizfly SSO bằng <strong>OAuth 2.0 + PKCE (S256)</strong>; token có thời hạn lưu trong SecureStore; nhận link chia sẻ từ app khác; cache và retry bằng TanStack Query.',
        '<strong>Phát triển chính</strong>; viết lại hệ thống trên Laravel mới (2022): schema MySQL, CMS quản trị, đồng bộ key lên <strong>Redis</strong> cho dịch vụ redirect; đổi URL đích không cần in lại mã QR.',
        'Quét mã độc <strong>VirusTotal</strong> qua hàng đợi (giới hạn tần suất bằng Redis, retry khi lỗi 429, quét lại định kỳ); dashboard thống kê <strong>2 triệu+ lượt click/tài khoản</strong> theo vị trí, thiết bị, nguồn.',
        'Khắc phục <strong>2 đợt pentest</strong> (10 và 12/2026): chặn SSRF (kiểm tra DNS/IP, kiểm tra từng bước redirect), vá IDOR bằng Policy, bổ sung test bảo mật bằng PHPUnit.',
      ],
      en: [
        'Led the ShortLink Mobile app in React Native + TypeScript in 3 weeks (12/2026), using AI coding tools to move faster: click-chart dashboard, link management, QR link creation, campaign reports; Android APK (EAS build) in internal acceptance testing.',
        'Built the <strong>Laravel Mobile API</strong> and Bizfly SSO sign-in with <strong>OAuth 2.0 + PKCE (S256)</strong>; expiring tokens kept in SecureStore; accepts links shared from other apps; caching and retries with TanStack Query.',
        '<strong>Main developer</strong>; rewrote the system on a newer Laravel (2022): MySQL schema, admin CMS, and <strong>Redis</strong> key sync for the redirect service; destinations change without reprinting QR codes.',
        '<strong>VirusTotal</strong> malware scanning through a queue (Redis rate limiting, retry on HTTP 429, periodic rescans); analytics for <strong>2M+ clicks per account</strong> by location, device and source.',
        'Fixed <strong>two pentest rounds</strong> (10 and 12/2026): blocked SSRF (DNS/IP checks, per-hop redirect validation), patched IDOR with policies, added PHPUnit security tests.',
      ],
    },
    links: [{ label: 'short.bizfly.vn', url: 'https://short.bizfly.vn/' }],
    visual: 'phone',
    screens: [
      {
        src: 'images/screen/shorlink.png',
        alt: { vi: 'Dashboard Bizfly Shortlink: biểu đồ lượt click, top nguồn truy cập, top vị trí và bảng quản trị liên kết.', en: 'Bizfly Shortlink dashboard: click chart, top referrers, top locations and the link admin table.' },
        caption: { vi: 'Dashboard web', en: 'Web dashboard' },
      },
    ],
    cvFacts: ['2019 – Nay', 'React Native + TypeScript', '3 tuần', 'Phụ trách app ShortLink', 'dùng AI coding', 'OAuth 2.0 + PKCE (S256)', '2 triệu+ lượt click/tài khoản', '2 đợt pentest'],
  },
  {
    id: 'ab-testing',
    period: { vi: '07/2023 – Nay', en: '07/2023 – Present' },
    kicker: { vi: 'Xây từ đầu CMS · Phát triển chính', en: 'CMS built from scratch · Main developer' },
    title: { vi: 'CMS nền tảng Recommendation & A/B Testing', en: 'Recommendation & A/B Testing Platform CMS' },
    metric: { value: '309', label: { vi: 'box đang chạy trên 40 trang báo', en: 'live widgets across 40 news sites' } },
    stack: ['Laravel 8', 'Vue 3', 'Inertia.js', 'PrimeVue', 'ApexCharts'],
    bullets: {
      vi: [
        '<strong>Xây từ đầu CMS với vai trò phát triển chính</strong>, kết nối API backend; thay macro trong JS core bằng cấu hình của từng box, đẩy lên CDN có xác thực TOTP, đang quản lý <strong>309 box trên 40 trang báo</strong> (PC, Mobile, App).',
        'Wizard cấu hình thử nghiệm A/B nhiều giai đoạn (chia traffic theo tỷ lệ), dashboard kết quả kiểm định thống kê (FDR 0,05) từ BigData; phân quyền theo site; gọi API có retry backoff và cảnh báo Telegram chống trùng lặp.',
      ],
      en: [
        '<strong>Built the CMS from scratch as main developer</strong>, integrated with the Recommendation/BigData backend APIs; replaces macros in the shared JS core with each widget\'s settings and pushes the result to a TOTP-protected CDN, now managing <strong>309 widgets across 40 news sites</strong> (PC, mobile, app).',
        'Multi-phase A/B experiment wizard (traffic split by ratio) and a dashboard of BigData\'s statistical results (FDR 0.05); per-site permissions; API calls with backoff retry and de-duplicated Telegram alerts.',
      ],
    },
    links: [],
    visual: 'ab',
    cvFacts: ['07/2023 – Nay', 'Xây từ đầu', '309 box trên 40 trang báo', 'TOTP', 'FDR 0,05'],
  },
  {
    id: 'webgis',
    period: { vi: '2023 – Nay', en: '2023 – Present' },
    kicker: { vi: 'WebGIS · Phát triển chính', en: 'WebGIS · Main developer' },
    title: { vi: 'Bản đồ số cho Cổng thông tin Nhà nước & Báo Giao Thông', en: 'Maps for Government Portals & Giao Thong Newspaper' },
    metric: { value: '−92%', label: { vi: 'dung lượng GeoJSON (33 MB → 2,5 MB)', en: 'GeoJSON size (33 MB → 2.5 MB)' } },
    stack: ['Vue 3', 'Laravel 12', 'QGIS', 'GeoJSON', 'Leaflet.js', 'MapSVG'],
    bullets: {
      vi: [
        'Phát triển chính bản đồ cho <strong>2 cổng thông tin Nhà nước</strong>: Cảnh báo thiên tai &amp; cứu hộ (Laravel 12 + Vue 3, 12/2025) và An toàn thực phẩm Hà Nội (widget nhúng Vue 3, 04/2026).',
        '<strong>Giảm 92% dung lượng GeoJSON</strong> (33 MB → 2,5 MB; 1,3 triệu → 83 nghìn đỉnh) bằng QGIS; ranh giới xã tải theo tỉnh khi zoom gần; Marker Clustering gom hàng nghìn điểm.',
        'Xây 2 chuyên đề bản đồ tương tác cho Báo Giao Thông bằng MapSVG: 22 dự án cao tốc Bắc – Nam (08/2023) và 12 tuyến hầm đường bộ (2024).',
      ],
      en: [
        'Main developer of the maps for <strong>two government portals</strong>: disaster warning &amp; rescue (Laravel 12 + Vue 3, 12/2025) and Hanoi food safety (embeddable Vue 3 widget, 04/2026).',
        '<strong>Cut GeoJSON size by 92%</strong> (33 MB → 2.5 MB; 1.3M → 83K vertices) with QGIS; ward boundaries load per province on zoom; marker clustering groups thousands of points.',
        'Built two interactive map features for Giao Thong newspaper with MapSVG: 22 North–South expressway projects (08/2023) and 12 road tunnels (2024).',
      ],
    },
    links: [
      { label: 'ATTP Hà Nội', labelEn: 'Hanoi Food Safety', url: 'https://antoanthucpham.hanoi.gov.vn' },
      { label: 'Cao tốc Bắc – Nam', labelEn: 'North–South Expressway', url: `${base}interactives/cao-toc-bac-nam/index.html` },
      { label: 'Hầm đường bộ', labelEn: 'Road Tunnels', url: `${base}interactives/ham-giao-thong/index.html` },
    ],
    visual: 'screens',
    screens: [
      {
        src: 'images/screen/caotoc.png',
        alt: { vi: 'Bản đồ cao tốc Bắc – Nam với danh sách 22 dự án và thông tin chi tiết từng đoạn.', en: 'North–South expressway map listing 22 projects with per-section details.' },
        caption: { vi: '22 dự án cao tốc', en: '22 expressway projects' },
      },
      {
        src: 'images/screen/12tuyenham.png',
        alt: { vi: 'Bản đồ tương tác 12 tuyến hầm với chiều dài, quy mô và giá trị xây lắp.', en: 'Interactive map of 12 tunnels with length, scale and construction value.' },
        caption: { vi: '12 tuyến hầm', en: '12 tunnels' },
      },
    ],
    cvFacts: ['2023 – Nay', '2 cổng thông tin Nhà nước', '92%', '33 MB → 2,5 MB', '1,3 triệu → 83 nghìn đỉnh', '22 dự án cao tốc', '12 tuyến hầm'],
  },
  {
    id: 'campaign-boxes',
    period: { vi: '06/2026 – Nay', en: '06/2026 – Present' },
    kicker: { vi: 'Svelte · Box chiến dịch', en: 'Svelte · Campaign widgets' },
    title: { vi: 'Box quảng cáo chiến dịch (Svelte)', en: 'Campaign Ad Boxes (Svelte)' },
    metric: { value: '30+', label: { vi: 'box tương tác, mỗi box có bản PC và mobile', en: 'interactive boxes, each in PC and mobile versions' } },
    stack: ['Svelte', 'JavaScript', 'Responsive', 'CSS Animation'],
    bullets: {
      vi: [
        'Phát triển <strong>30+ box quảng cáo tương tác</strong> cho Long Châu, TH, VPBank, English1, Revive và BV Hồng Ngọc: sticky bar, quiz, combo, slide thông tin, before/after; mỗi box có bản PC và mobile.',
        'Bổ sung tính năng xuất banner HTML cho định dạng Carousel trong công cụ quản lý quảng cáo (Svelte + PHP).',
      ],
      en: [
        'Built <strong>30+ interactive ad boxes</strong> for Long Châu, TH, VPBank, English1, Revive and Hồng Ngọc Hospital: sticky bars, quizzes, combos, info slides, before/after; each in PC and mobile versions.',
        'Added HTML banner export for the carousel format in the ad management tool (Svelte + PHP).',
      ],
    },
    links: [{ label: 'Soha · Box Revive (ASIAD)', labelEn: 'Soha · Revive box (ASIAD)', url: 'https://soha.vn/lich-thi-dau-asiad-ngay-20-9-the-thao-viet-nam-mo-hang-huy-chuong-198260920081317925.htm' }],
    visual: 'boxes',
    cvFacts: ['06/2026 – Nay', '30+ box quảng cáo tương tác', 'Long Châu, TH, VPBank, English1, Revive và BV Hồng Ngọc'],
  },
  {
    id: 'cms',
    period: { vi: '03/2026 – Nay', en: '03/2026 – Present' },
    kicker: { vi: 'Xây từ đầu & viết lại · Làm chính', en: 'Built from scratch & rewritten · Main developer' },
    title: { vi: 'CMS & Microsite chiến dịch', en: 'Campaign CMS & Microsites' },
    metric: { value: '3', label: { vi: 'hệ thống làm chính: CMS Athena, CMS Diana, app vinh danh', en: 'systems as main developer: Athena CMS, Diana CMS, recognition app' } },
    stack: ['Laravel 10–13', 'Vue 3', 'Vuetify', 'React 19', 'BizFly S3'],
    bullets: {
      vi: [
        'Xây từ đầu <strong>CMS Athena</strong> (Laravel 13 + React 19): sửa landing trực tiếp trên trang (bấm để sửa, kéo đổi thứ tự), lưu ảnh lên BizFly S3.',
        'Viết lại <strong>CMS microsite Diana</strong> (có từ 2024): 36 màn hình quản trị, xem trước khi lưu, hướng dẫn từng bước, bắt đổi mật khẩu lần đầu, nhật ký hoạt động.',
        'Xây từ đầu <strong>ứng dụng vinh danh nhân viên</strong> (Laravel 12 + Vue 3): OTP, chụp ảnh gửi API nhận diện khuôn mặt, màn hình TV tự cập nhật, thẻ chia sẻ.',
      ],
      en: [
        'Built the <strong>Athena CMS</strong> from scratch (Laravel 13 + React 19): on-page landing editor (click to edit, drag to reorder), images stored on BizFly S3.',
        'Rewrote the <strong>Diana microsite CMS</strong> (live since 2024): 36 admin screens, preview before saving, step-by-step guides, forced first-login password change, activity log.',
        'Built an <strong>employee recognition app</strong> from scratch (Laravel 12 + Vue 3): OTP, photo capture sent to a face recognition API, a self-updating TV screen, share cards.',
      ],
    },
    links: [
      { label: 'Athena', url: 'https://athenacm.vn/' },
      { label: 'Diana', url: 'https://diana-lacongaithattuyet.com/' },
    ],
    visual: 'cms',
    cvFacts: ['03/2026 – Nay', 'CMS Athena', 'Laravel 13 + React 19', 'BizFly S3', 'CMS microsite Diana', '36 màn hình quản trị', 'ứng dụng vinh danh nhân viên', 'API nhận diện khuôn mặt'],
  },
  {
    id: 'landing',
    period: { vi: '2022 – Nay', en: '2022 – Present' },
    kicker: { vi: 'Motion · Phụ trách kỹ thuật từ 08/2025', en: 'Motion · Tech owner since 08/2025' },
    title: { vi: 'Landing Page chiến dịch & Emagazine CafeF', en: 'Campaign Landing Pages & CafeF Emagazines' },
    metric: { value: 'GSAP', label: { vi: 'ScrollTrigger & scrollytelling', en: 'ScrollTrigger & scrollytelling' } },
    stack: ['HTML5', 'SCSS', 'JavaScript', 'GSAP ScrollTrigger'],
    bullets: {
      vi: [
        'Phụ trách kỹ thuật mảng Landing Page chiến dịch từ 08/2025 (ước lượng, phát triển, bảo trì): OMO "Gieo triệu mầm xanh", Athena.',
        'Scrollytelling cho chuỗi Emagazine Bất động sản và Công nghệ trên CafeF; tối ưu ảnh cho di động.',
      ],
      en: [
        'Technical owner of campaign landing pages since 08/2025 (estimation, build, upkeep): OMO, Athena.',
        'Scrollytelling for CafeF\'s real estate and technology Emagazine series; mobile image optimization.',
      ],
    },
    links: [
      { label: 'OMO — Gieo triệu mầm xanh', url: 'https://omogieotrieumamxanh.vn/' },
      { label: 'Athena', url: 'https://athenacm.vn/' },
    ],
    visual: 'screens',
    screens: [
      {
        src: 'images/screen/omo.png',
        alt: { vi: 'Landing page chiến dịch OMO Gieo triệu mầm xanh.', en: 'OMO "Gieo triệu mầm xanh" campaign landing page.' },
        caption: { vi: 'OMO', en: 'OMO' },
      },
      {
        src: 'images/screen/athena.png',
        alt: { vi: 'Landing page Athena với minh họa thương hiệu và khung cảnh phố Tết.', en: 'Athena landing page with brand illustration and a Tet street scene.' },
        caption: { vi: 'Athena', en: 'Athena' },
      },
    ],
    cvFacts: ['2022 – Nay', 'từ 08/2025', 'Gieo triệu mầm xanh', 'Athena', 'CafeF'],
  },
]

export const otherProjects = [
  {
    id: 'chatbot',
    title: { vi: 'Chatbot AI tư vấn tài trợ', en: 'AI Sponsorship Advisor Chatbot' },
    text: {
      vi: 'adsponsor.vn (Vue 3): polling liên tục từ API AI, chuyển JSON thành nhiều loại khối giao diện, dự phòng khi mất kết nối, thu thập lead.',
      en: 'adsponsor.vn (Vue 3): continuous polling of an AI API, JSON rendered into multiple UI block types, offline fallback, lead capture.',
    },
    icon: 'chat',
  },
  {
    id: 'adtech',
    title: { vi: 'Hệ thống AdTech', en: 'AdTech Systems' },
    text: {
      vi: 'Phát triển chính tool Ads Demo (demo quảng cáo PC/Mobile trên trang báo thật, nay chạy Laravel 12); AdServing, Tag Manager: tính năng mới (link tracking, báo cáo, API tạo tag) và vá bảo mật.',
      en: 'Main developer of the Ads Demo tool (PC/mobile ad demos on real news pages, now on Laravel 12); AdServing and Tag Manager: new features (link tracking, reports, tag creation API) and security fixes.',
    },
    icon: 'shield',
  },
]

/** Mốc thời gian, mới nhất trước. kind: 'ship' | 'award' | 'role' | 'edu' */
export const timeline = [
  { date: '12/2026', kind: 'ship', title: { vi: 'Ra mắt app ShortLink Mobile', en: 'Shipped the ShortLink Mobile app' }, text: { vi: 'React Native + TypeScript, Mobile API Laravel, SSO OAuth 2.0 + PKCE. APK Android nghiệm thu nội bộ.', en: 'React Native + TypeScript, Laravel Mobile API, OAuth 2.0 + PKCE SSO. Android APK in internal testing.' } },
  { date: '12/2026', kind: 'ship', title: { vi: 'Viết lại CMS microsite Diana', en: 'Rewrote the Diana microsite CMS' }, text: { vi: '36 màn hình quản trị, xem trước, hướng dẫn từng bước, nhật ký hoạt động.', en: '36 admin screens, previews, step-by-step guides, activity log.' } },
  { date: '11/2026', kind: 'ship', title: { vi: 'CMS Athena: sửa landing trực tiếp', en: 'Athena CMS: on-page landing editor' }, text: { vi: 'Laravel 13 + React 19, lưu ảnh lên BizFly S3.', en: 'Laravel 13 + React 19, images on BizFly S3.' } },
  { date: '10 & 12/2026', kind: 'ship', title: { vi: 'Khắc phục 2 đợt pentest Shortlink', en: 'Fixed two Shortlink pentest rounds' }, text: { vi: 'Chặn SSRF, vá IDOR, bổ sung test bảo mật PHPUnit.', en: 'Blocked SSRF, patched IDOR, added PHPUnit security tests.' } },
  { date: '06/2026', kind: 'ship', title: { vi: 'Bắt đầu mảng box chiến dịch Svelte', en: 'Started Svelte campaign boxes' }, text: { vi: '30+ box cho Long Châu, TH, VPBank, Revive…', en: '30+ boxes for Long Châu, TH, VPBank, Revive…' } },
  { date: '02/2026 – 05/2026', kind: 'ship', title: { vi: 'Website Admicro: giao diện mới & báo giá', en: 'Admicro website: redesign & quotes' }, text: { vi: 'Trang chủ theo thiết kế mới, quản lý báo giá có phân quyền và tìm kiếm, thêm ngôn ngữ, mục nhà phân phối (Laravel).', en: 'New homepage from the redesign, quote management with permissions and search, extra language, distributors section (Laravel).' } },
  { date: '04/2026', kind: 'ship', title: { vi: 'Bản đồ An toàn thực phẩm Hà Nội', en: 'Hanoi Food Safety map' }, text: { vi: 'Widget bản đồ nhúng bằng Vue 3.', en: 'Embeddable Vue 3 map widget.' } },
  { date: '03/2026', kind: 'ship', title: { vi: 'Ứng dụng vinh danh nhân viên', en: 'Employee recognition app' }, text: { vi: 'Laravel 12 + Vue 3: OTP, nhận diện khuôn mặt, màn hình TV.', en: 'Laravel 12 + Vue 3: OTP, face recognition, TV screen.' } },
  { date: '12/2025', kind: 'ship', title: { vi: 'Bản đồ Cảnh báo thiên tai & cứu hộ', en: 'Disaster warning & rescue map' }, text: { vi: 'Laravel 12 + Vue 3; GeoJSON giảm 92% bằng QGIS.', en: 'Laravel 12 + Vue 3; GeoJSON cut by 92% with QGIS.' } },
  { date: '09/2025', kind: 'ship', title: { vi: 'Phát triển tiếp Ads Demo bản Laravel 12', en: 'Continued Ads Demo on Laravel 12' }, text: { vi: 'Chuyển các thay đổi từ bản cũ sang; thêm định dạng In-Image, quản lý zone theo site, phân quyền, API upload.', en: 'Ported changes from the old version; added the In-Image format, per-site zone management, permissions and an upload API.' } },
  { date: '08/2025', kind: 'role', title: { vi: 'Phụ trách kỹ thuật Landing Page chiến dịch', en: 'Tech owner of campaign landing pages' }, text: { vi: 'Ước lượng, phát triển, bảo trì.', en: 'Estimation, development, maintenance.' } },
  { date: '2025', kind: 'award', title: { vi: 'Nhân viên Xuất sắc VCCorp', en: 'VCCorp Outstanding Employee' } },
  { date: '2024', kind: 'ship', title: { vi: 'Bản đồ 12 tuyến hầm đường bộ', en: '12 road tunnels map' }, text: { vi: 'Báo Giao Thông, MapSVG.', en: 'Giao Thong newspaper, MapSVG.' } },
  { date: '03/2024 – 11/2024', kind: 'ship', title: { vi: 'A/B Testing: thử nghiệm nhiều giai đoạn', en: 'A/B testing: multi-phase experiments' }, text: { vi: 'So sánh kết quả giữa các giai đoạn, thuật toán recommend, báo cáo widget.', en: 'Phase-by-phase result comparison, recommendation algorithm, widget reports.' } },
  { date: '06/2024', kind: 'ship', title: { vi: 'Shortlink: chặn URL trỏ về IP nội bộ', en: 'Shortlink: blocked URLs resolving to internal IPs' }, text: { vi: 'Kiểm tra IP của host khi tạo link.', en: 'Host IP check when creating links.' } },
  { date: '11/2023', kind: 'ship', title: { vi: 'Tool Tag Manager', en: 'Tag Manager tool' }, text: { vi: 'API tạo tag, phân quyền, helpdesk, container Admicro; chuyển lên PHP 7.4.', en: 'Tag creation API, permissions, helpdesk, Admicro container; moved to PHP 7.4.' } },
  { date: '08/2023', kind: 'ship', title: { vi: 'Bản đồ 22 dự án cao tốc Bắc – Nam', en: 'North–South expressway map (22 projects)' }, text: { vi: 'Báo Giao Thông, MapSVG.', en: 'Giao Thong newspaper, MapSVG.' } },
  { date: '07/2023', kind: 'ship', title: { vi: 'Khởi tạo CMS A/B Testing', en: 'Started the A/B testing CMS' }, text: { vi: 'Xây từ đầu CMS; nay quản lý 309 box trên 40 trang báo.', en: 'Built the CMS from scratch; now managing 309 widgets on 40 sites.' } },
  { date: '2023', kind: 'award', title: { vi: 'Nhân viên Xuất sắc VCCorp', en: 'VCCorp Outstanding Employee' } },
  { date: '10/2022', kind: 'ship', title: { vi: 'Tool Adserving', en: 'Adserving tool' }, text: { vi: 'Quản lý agency, brand, tracking bên thứ ba, đăng nhập SSO (Laravel 7, Vue).', en: 'Agency and brand management, third-party tracking, SSO login (Laravel 7, Vue).' } },
  { date: '2022', kind: 'ship', title: { vi: 'Viết lại Shortlink trên Laravel mới', en: 'Rewrote Shortlink on a newer Laravel' }, text: { vi: 'Cùng năm bắt đầu làm Emagazine CafeF.', en: 'Same year: started CafeF Emagazines.' } },
  { date: '2022', kind: 'award', title: { vi: 'Nhân viên Xuất sắc VCCorp', en: 'VCCorp Outstanding Employee' } },
  { date: '06/2021 – 11/2021', kind: 'ship', title: { vi: 'Shortlink: đăng nhập Bizfly & click gian lận', en: 'Shortlink: Bizfly login & click fraud' }, text: { vi: 'Chuyển đăng nhập sang Bizfly, đăng nhập theo domain riêng, biểu đồ click gian lận.', en: 'Moved login to Bizfly, per-domain login, click-fraud chart.' } },
  { date: '04/2021', kind: 'ship', title: { vi: 'Phát triển chính tool Ads Demo', en: 'Main developer of the Ads Demo tool' }, text: { vi: 'Demo quảng cáo trên trang báo thật: nhập URL, đặt vùng quảng cáo PC/mobile, lưu bản demo để chia sẻ (Laravel, jQuery).', en: 'Ad demos on real news pages: enter a URL, place PC/mobile ad zones, save a shareable demo (Laravel, jQuery).' } },
  { date: '2019 – 2020', kind: 'role', title: { vi: 'Hỗ trợ vị trí quảng cáo trên dev-ssp', en: 'Ad placement support on dev-ssp' }, text: { vi: 'Quản lý vị trí quảng cáo cho các site nội bộ VCCorp trên tool dev-ssp.', en: 'Managed ad placements for VCCorp in-house sites on the dev-ssp tool.' } },
  { date: '2019', kind: 'role', title: { vi: 'Gia nhập VCCorp', en: 'Joined VCCorp' }, text: { vi: 'Fullstack Software Engineer, bắt đầu tham gia hệ thống Shortlink (short.bizfly.vn).', en: 'Fullstack Software Engineer; started on the Shortlink platform (short.bizfly.vn).' } },
  { date: '09/2018 – 05/2019', kind: 'role', title: { vi: 'Lập trình viên PHP, Viện Đại học Mở Hà Nội', en: 'PHP Developer, Hanoi Open University' }, text: { vi: 'Module xét tuyển, hồ sơ, học phí (CodeIgniter, MySQL); quản lý sinh viên, lịch học, điểm (Laravel).', en: 'Admissions, records and tuition modules (CodeIgniter, MySQL); student, schedule and grade management (Laravel).' } },
]

export const skills = [
  { id: 'backend', title: { vi: 'Backend', en: 'Backend' }, items: ['PHP', 'Laravel (7–13)', 'RESTful API', 'MySQL', 'Redis', 'Queue/Job', 'CodeIgniter'] },
  { id: 'frontend', title: { vi: 'Frontend', en: 'Frontend' }, items: ['Vue.js 3', 'Composition API', 'Inertia.js', 'PrimeVue', 'TypeScript', 'Svelte', 'JavaScript ES6+', 'HTML5', 'CSS3/SCSS', 'Tailwind CSS', 'GSAP ScrollTrigger'] },
  { id: 'mobile', title: { vi: 'Mobile (AI hỗ trợ)', en: 'Mobile (AI-assisted)' }, items: ['React', 'React Native', 'Expo Router', 'EAS Build', 'TanStack Query', 'Expo SecureStore', 'Deep Linking', 'Android'] },
  { id: 'security', title: { vi: 'Bảo mật & Chất lượng', en: 'Security & Quality' }, items: ['OAuth 2.0 + PKCE', 'SSO', 'SSRF/IDOR', 'PHPUnit', 'ESLint', 'Prettier'] },
  { id: 'data', title: { vi: 'Dữ liệu & Bản đồ', en: 'Data & Maps' }, items: ['QGIS', 'GeoJSON', 'Leaflet.js', 'Marker Clustering', 'MapSVG', 'ApexCharts', 'Chart.js'] },
  { id: 'tools', title: { vi: 'Công cụ & Làm việc nhóm', en: 'Tools & Teamwork' }, items: ['Git', 'Docker', 'Vite', 'Webpack', 'Linux', 'AI coding (Claude Code, Codex, Antigravity)', 'Mentoring', 'UAT & handover docs'] },
]

/** Cách làm việc: mỗi ý đều có dẫn chứng trong CV. */
export const workStyle = [
  { id: 'e2e', title: { vi: 'Làm chủ từ đầu đến cuối', en: 'End-to-end ownership' }, text: { vi: 'Từ schema MySQL, API Laravel đến giao diện Vue và app React Native.', en: 'From MySQL schemas and Laravel APIs to Vue interfaces and a React Native app.' } },
  { id: 'mentor', title: { vi: 'Hướng dẫn thành viên', en: 'Mentoring' }, text: { vi: 'Giao việc và review code cho 1 thành viên ở cả Shortlink và nền tảng A/B Testing.', en: 'Assigned tasks to and reviewed code for one teammate on both Shortlink and the A/B testing platform.' } },
  { id: 'secure', title: { vi: 'Bảo mật là một phần của việc làm', en: 'Security as part of the job' }, text: { vi: 'Khắc phục 2 đợt pentest, PKCE cho SSO mobile, test bảo mật bằng PHPUnit.', en: 'Fixed two pentest rounds, PKCE for mobile SSO, PHPUnit security tests.' } },
  { id: 'ai', title: { vi: 'Dùng AI để giao hàng nhanh hơn', en: 'AI to ship faster' }, text: { vi: 'Dùng Claude Code, Codex và Antigravity trong quy trình, tự review và chịu trách nhiệm code; app mobile ra mắt trong 3 tuần.', en: 'Claude Code, Codex and Antigravity in the daily workflow, with my own review and ownership of the code; a mobile app shipped in 3 weeks.' } },
]

export const education = {
  degree: { vi: 'Kỹ sư Công nghệ Phần mềm', en: 'B.Eng. in Software Engineering' },
  school: { vi: 'Viện Đại học Mở Hà Nội', en: 'Hanoi Open University' },
  period: '2015 – 2019',
  note: { vi: 'Giải Ba Nghiên cứu Khoa học cấp trường (05/2019): phân cụm K-Means trên R.', en: 'Third Prize, university research award (05/2019): K-Means clustering in R.' },
}

export const awards = {
  title: { vi: 'Nhân viên Xuất sắc VCCorp', en: 'VCCorp Outstanding Employee' },
  years: ['2022', '2023', '2025'],
}

export const seo = {
  title: 'Nguyễn Thị Thùy Dương — Fullstack Software Engineer (PHP/Laravel, Vue.js)',
  description:
    'Fullstack Software Engineer 7+ năm tại VCCorp: nền tảng A/B Testing 309 box trên 40 trang báo, bản đồ WebGIS giảm 92% GeoJSON, app ShortLink bằng React Native.',
  socialTitle: 'Nguyễn Thị Thùy Dương · Fullstack Software Engineer',
  socialDescription: 'PHP/Laravel · Vue.js · MySQL · Redis · WebGIS',
  knowsAbout: ['Laravel', 'PHP', 'Vue.js', 'MySQL', 'Redis', 'TypeScript', 'Svelte', 'React Native', 'OAuth 2.0', 'QGIS', 'Leaflet.js', 'GeoJSON', 'A/B Testing'],
}
