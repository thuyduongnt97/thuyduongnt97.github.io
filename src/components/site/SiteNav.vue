<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { person } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'
import { useTheme } from '../../composables/useTheme.js'

const { t, isEn, toggleLocale } = useLocale()
const { theme, toggleTheme } = useTheme()

const links = [
  { href: '#projects', label: { vi: 'Dự án', en: 'Work' } },
  { href: '#journey', label: { vi: 'Hành trình', en: 'Journey' } },
  { href: '#skills', label: { vi: 'Kỹ năng', en: 'Skills' } },
  { href: '#contact', label: { vi: 'Liên hệ', en: 'Contact' } },
]

const scrolled = ref(false)
const open = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 12 }

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': scrolled || open }">
    <div class="container nav__inner">
      <a href="#top" class="nav__brand" @click="open = false">
        <span class="nav__logo" aria-hidden="true">{{ person.initials }}</span>
        <span class="nav__name">{{ isEn ? person.nameEn : person.name }}</span>
      </a>

      <nav class="nav__links" :class="{ 'nav__links--open': open }" :aria-label="isEn ? 'Main' : 'Chính'">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="open = false">{{ t(link.label) }}</a>
      </nav>

      <div class="nav__actions">
        <button
          type="button"
          class="nav__icon"
          :aria-label="isEn ? 'Xem bằng tiếng Việt' : 'View in English'"
          @click="toggleLocale"
        >
          <span class="mono">{{ isEn ? 'VI' : 'EN' }}</span>
        </button>
        <button
          type="button"
          class="nav__icon"
          :aria-label="theme === 'dark' ? t({ vi: 'Chuyển giao diện sáng', en: 'Switch to light mode' }) : t({ vi: 'Chuyển giao diện tối', en: 'Switch to dark mode' })"
          @click="toggleTheme"
        >
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" />
        </button>
        <a class="btn btn--primary nav__cv" :href="t(person.cvPdf)" :download="t(person.cvFileName)">
          <AppIcon name="download" />
          <span>CV</span>
        </a>
        <button
          type="button"
          class="nav__icon nav__menu"
          :aria-expanded="open"
          :aria-label="t({ vi: 'Mở menu', en: 'Open menu' })"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
  border-bottom: 1px solid transparent;
}

.nav--scrolled {
  background: color-mix(in srgb, var(--bg) 78%, transparent);
  border-bottom-color: var(--border);
  backdrop-filter: blur(16px) saturate(140%);
}

.nav__inner {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 72px;
}

.nav__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.nav__logo {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--brand-grad);
  color: #fff;
  font: 700 14px/1 var(--font-mono);
  box-shadow: 0 8px 20px -8px rgba(124, 58, 237, 0.7);
}

.nav__links {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.nav__links a {
  padding: 8px 14px;
  border-radius: 999px;
  color: var(--muted);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s, background 0.2s;
}

.nav__links a:hover {
  color: var(--text);
  background: var(--chip);
}

.nav__actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--card);
  color: var(--text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s;
}

.nav__icon:hover {
  border-color: var(--violet);
}

.nav__cv {
  min-height: 40px;
  padding: 0 16px;
  font-size: 14px;
}

.nav__menu {
  display: none;
}

@media (max-width: 860px) {
  .nav__name {
    display: none;
  }

  .nav__actions {
    margin-left: auto;
  }

  .nav__menu {
    display: grid;
  }

  .nav__links {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    padding: 8px 20px 20px;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    transform: translateY(-8px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
  }

  .nav__links--open {
    transform: none;
    opacity: 1;
    pointer-events: auto;
  }

  .nav__links a {
    padding: 14px 4px;
    border-radius: 0;
    border-bottom: 1px solid var(--border);
    font-size: 17px;
  }
}

/* Điện thoại nhỏ (320–380px): thu khoảng cách để logo + 4 nút vừa một hàng, không tràn ngang. */
@media (max-width: 380px) {
  .nav__inner {
    gap: 12px;
  }

  .nav__actions {
    gap: 4px;
  }

  .nav__icon {
    width: 38px;
    height: 38px;
  }

  .nav__cv {
    padding: 0 12px;
  }
}
</style>
