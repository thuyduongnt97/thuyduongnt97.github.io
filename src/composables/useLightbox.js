import { ref } from 'vue'

/** Ảnh đang mở trong lightbox: { src, alt, caption } hoặc null. */
const current = ref(null)

export function useLightbox() {
  const open = (image) => { current.value = image }
  const close = () => { current.value = null }
  return { current, open, close }
}
