import { ref } from 'vue'

const STORAGE_KEY = 'theme'

function readTheme() {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

const theme = ref(readTheme())

/** Đồng bộ với đoạn script khởi tạo theme trong index.html. */
export function useTheme() {
  function setTheme(next) {
    theme.value = next
    const root = document.documentElement
    root.classList.toggle('dark', next === 'dark')
    root.setAttribute('data-theme', next)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', next === 'dark' ? '#07080c' : '#f6f6fa')
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage errors
    }
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return { theme, setTheme, toggleTheme }
}
