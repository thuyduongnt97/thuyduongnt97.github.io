<script setup>
import AppIcon from './AppIcon.vue'
import PhoneMockup from './PhoneMockup.vue'
import { person } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'

const { t, isEn } = useLocale()

const floats = [
  { id: 'laravel', text: 'Laravel · Vue 3', tone: 'violet' },
  { id: 'pkce', text: 'OAuth 2.0 + PKCE', tone: 'cyan' },
  { id: 'ab', text: { vi: '309 box · 40 trang báo', en: '309 widgets · 40 sites' }, tone: 'blue' },
  { id: 'geo', text: '−92% GeoJSON', tone: 'mint' },
]
</script>

<template>
  <section id="top" class="hero">
    <div class="grid-bg" aria-hidden="true" />
    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="hero__pill" v-reveal>
          <span class="hero__dot" aria-hidden="true" />
          <AppIcon name="pin" :size="15" />
          {{ t(person.location) }} · VCCorp {{ isEn ? 'since' : 'từ' }} 2019
        </p>

        <h1 class="hero__name" v-reveal="80">{{ isEn ? person.nameEn : person.name }}</h1>
        <p class="hero__role" v-reveal="140">
          <span class="grad-text">{{ t(person.role) }}</span>
          <span class="hero__stack mono">{{ person.stackLine }}</span>
        </p>

        <p class="hero__headline" v-reveal="200">{{ t(person.headline) }}</p>
        <p class="hero__summary" v-reveal="260">{{ t(person.summary) }}</p>

        <div class="hero__ctas" v-reveal="320">
          <a href="#projects" class="btn btn--primary">
            {{ t({ vi: 'Xem dự án', en: 'See my work' }) }}
            <AppIcon name="arrow-right" />
          </a>
          <a :href="t(person.cvPdf)" :download="t(person.cvFileName)" class="btn">
            <AppIcon name="download" />
            {{ t({ vi: 'Tải CV (PDF)', en: 'Download CV (PDF)' }) }}
          </a>
          <a :href="`mailto:${person.email}`" class="btn btn--ghost">
            <AppIcon name="mail" />
            {{ t({ vi: 'Gửi email', en: 'Email me' }) }}
          </a>
        </div>
      </div>

      <div class="hero__visual" v-reveal="200">
        <div class="hero__halo" aria-hidden="true" />
        <PhoneMockup class="hero__phone" />
        <span
          v-for="(f, i) in floats"
          :key="f.id"
          class="hero__float mono"
          :class="[`hero__float--${i + 1}`, `tone-${f.tone}`]"
          aria-hidden="true"
        >{{ t(f.text) }}</span>
        <p class="hero__caption mono">
          {{ t({ vi: 'ShortLink Mobile · app mới nhất, ra mắt 12/2026', en: 'ShortLink Mobile · latest app, shipped 12/2026' }) }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 140px 0 40px;
  overflow: hidden;
}

.hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: 48px;
}

.hero__pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 28px;
  padding: 7px 14px 7px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--card);
  color: var(--muted);
  font-size: 14px;
  font-weight: 500;
}

.hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-grad);
  box-shadow: 0 0 0 4px var(--glow-a);
}

.hero__name {
  margin: 0;
  font-size: clamp(44px, 7vw, 88px);
  line-height: 0.98;
  font-weight: 800;
  letter-spacing: -0.045em;
}

.hero__role {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 16px;
  margin: 20px 0 0;
  font-size: clamp(22px, 2.6vw, 30px);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.hero__stack {
  color: var(--faint);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0;
}

.hero__headline {
  max-width: 600px;
  margin: 28px 0 0;
  font-size: clamp(19px, 1.8vw, 22px);
  line-height: 1.45;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.hero__summary {
  max-width: 600px;
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 17px;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 36px;
}

.hero__visual {
  position: relative;
  display: grid;
  justify-items: center;
  padding: 20px 0 10px;
}

.hero__halo {
  position: absolute;
  top: 8%;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: conic-gradient(from 200deg, #a78bfa, #60a5fa, #22d3ee, #a78bfa);
  filter: blur(70px);
  opacity: 0.45;
  animation: spin 18s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.hero__phone {
  position: relative;
  animation: float 7s ease-in-out infinite;
}

@keyframes float {
  50% {
    transform: translateY(-12px);
  }
}

.hero__float {
  position: absolute;
  padding: 9px 14px;
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  background: color-mix(in srgb, var(--bg-elev) 82%, transparent);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  animation: float 6s ease-in-out infinite;
}

.hero__float::before {
  content: '';
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--tone);
  vertical-align: 1px;
}

.tone-violet { --tone: #a78bfa; }
.tone-cyan { --tone: #22d3ee; }
.tone-blue { --tone: #60a5fa; }
.tone-mint { --tone: #34d399; }

/* Các chip đặt ở vùng trống của mockup để không che chữ trên màn hình */
.hero__float--1 { top: 0; left: 2%; animation-delay: -1s; }
.hero__float--2 { top: 50%; right: -4%; animation-delay: -3s; }
.hero__float--3 { bottom: 21%; left: -4%; animation-delay: -2s; }
.hero__float--4 { top: 66%; right: -2%; animation-delay: -4s; }

.hero__caption {
  margin: 22px 0 0;
  color: var(--faint);
  font-size: 12px;
}

@media (max-width: 960px) {
  .hero {
    padding-top: 120px;
  }

  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 56px;
  }
}

@media (max-width: 520px) {
  .hero__float {
    font-size: 11px;
    padding: 7px 10px;
  }

  .hero__float--2,
  .hero__float--4 {
    right: 0;
  }

  .hero__float--3 {
    left: 0;
  }

  .hero__ctas .btn {
    flex: 1 1 100%;
  }
}
</style>
