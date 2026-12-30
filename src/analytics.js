// Thống kê lượt xem bằng GoatCounter (không dùng cookie). Mã đếm lượt xem nằm trong index.html;
// file này ghi thêm sự kiện khi có người tải CV PDF hoặc mở CV online.
// Gửi link kèm ?ref=<nơi gửi> (ví dụ ?ref=okxe) để GoatCounter ghi nơi đó vào mục Referrer.
export function trackCvClicks() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]')
    if (!link) return
    const file = new URL(link.href, location.href).pathname.split('/').pop()
    const match = file.match(/^cv-thuyduong(-en)?\.(pdf|html)$/)
    if (!match) return
    const lang = match[1] ? 'en' : 'vi'
    const name = match[2] === 'pdf' ? `tai-cv-pdf-${lang}` : `xem-cv-web-${lang}`
    window.goatcounter?.count?.({ path: name, title: name, event: true })
  })
}
