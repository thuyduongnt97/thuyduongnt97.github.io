<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { person } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'

const { t, isEn } = useLocale()
const copied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(person.email)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1800)
  } catch {
    window.location.href = `mailto:${person.email}`
  }
}
</script>

<template>
  <footer id="contact" class="contact">
    <div class="container">
      <div class="contact__card" v-reveal>
        <div class="grid-bg" aria-hidden="true" />
        <p class="eyebrow">05 · {{ t({ vi: 'Liên hệ', en: 'Contact' }) }}</p>
        <h2 class="contact__title">
          {{ t({ vi: 'Cùng xây sản phẩm', en: "Let's build your" }) }}
          <span class="grad-text">{{ t({ vi: 'tiếp theo?', en: 'next product.' }) }}</span>
        </h2>
        <p class="contact__lead">
          {{ t({ vi: 'Liên hệ qua email, điện thoại hoặc tải CV đầy đủ bên dưới.', en: 'Reach me by email or phone, or download the full CV below.' }) }}
        </p>

        <div class="contact__email">
          <a :href="`mailto:${person.email}`" class="contact__address">{{ person.email }}</a>
          <button type="button" class="btn" @click="copyEmail">
            <AppIcon :name="copied ? 'check' : 'copy'" />
            <span aria-live="polite">{{ copied ? t({ vi: 'Đã chép', en: 'Copied' }) : t({ vi: 'Chép email', en: 'Copy email' }) }}</span>
          </button>
        </div>

        <div class="contact__links">
          <a :href="person.phoneHref" class="btn"><AppIcon name="phone" />{{ person.phone }}</a>
          <a :href="person.github" target="_blank" rel="noopener noreferrer" class="btn"><AppIcon name="github" />GitHub</a>
          <a :href="t(person.cvPdf)" :download="t(person.cvFileName)" class="btn btn--primary"><AppIcon name="download" />{{ t({ vi: 'Tải CV (PDF)', en: 'Download CV (PDF)' }) }}</a>
          <a :href="t(person.cvHtml)" target="_blank" rel="noopener noreferrer" class="btn btn--ghost"><AppIcon name="file" />{{ t({ vi: 'Xem CV trên web', en: 'View CV online' }) }}</a>
        </div>
      </div>

      <div class="foot">
        <span>© {{ new Date().getFullYear() }} {{ isEn ? person.nameEn : person.name }}</span>
        <span class="mono">Vue 3 · Vite · {{ t({ vi: 'Hà Nội', en: 'Hanoi' }) }}</span>
        <a href="#top">{{ t({ vi: 'Lên đầu trang ↑', en: 'Back to top ↑' }) }}</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.contact {
  padding: 120px 0 40px;
}

.contact__card {
  position: relative;
  overflow: hidden;
  padding: clamp(36px, 6vw, 80px);
  border: 1px solid var(--border);
  border-radius: 32px;
  background:
    radial-gradient(ellipse at 15% 0%, var(--glow-a), transparent 55%),
    radial-gradient(ellipse at 100% 100%, var(--glow-b), transparent 55%),
    var(--bg-elev);
  box-shadow: var(--shadow-lg);
}

.contact__card > :not(.grid-bg) {
  position: relative;
}

.contact__title {
  max-width: 820px;
  margin: 18px 0 0;
  font-size: clamp(36px, 6vw, 72px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.045em;
}

.contact__lead {
  margin: 20px 0 0;
  color: var(--muted);
  font-size: 17px;
}

.contact__email {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin-top: 36px;
}

.contact__address {
  font-size: clamp(20px, 3vw, 32px);
  font-weight: 700;
  letter-spacing: -0.02em;
  text-decoration: none;
  border-bottom: 2px solid var(--border-strong);
  transition: border-color 0.2s;
  word-break: break-all;
}

.contact__address:hover {
  border-color: var(--violet);
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  margin-top: 40px;
  color: var(--faint);
  font-size: 14px;
}

.foot a {
  text-decoration: none;
}

.foot a:hover {
  color: var(--text);
}

@media (pointer: coarse) {
  .foot a {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    margin-block: -9px;
  }
}
</style>
