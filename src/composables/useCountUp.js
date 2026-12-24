import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Đếm từ 0 tới `target` khi phần tử `elRef` hiện trên màn hình.
 * Người dùng bật "giảm chuyển động" thì hiện ngay số cuối.
 */
export function useCountUp(elRef, target, duration = 1400) {
  const current = ref(0)
  let io
  let frame

  function run() {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      current.value = target
      return
    }
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      current.value = Math.round(target * (1 - Math.pow(1 - p, 3)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }

  onMounted(() => {
    if (typeof IntersectionObserver === 'undefined' || !elRef.value) {
      current.value = target
      return
    }
    io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        run()
      },
      { threshold: 0.4 },
    )
    io.observe(elRef.value)
  })

  onBeforeUnmount(() => {
    io?.disconnect()
    if (frame) cancelAnimationFrame(frame)
  })

  return current
}
