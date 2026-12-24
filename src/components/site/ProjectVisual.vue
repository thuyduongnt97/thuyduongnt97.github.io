<script setup>
// Phần hình minh họa của mỗi case study. Dự án có ảnh thật thì dùng ảnh;
// A/B Testing, box Svelte và CMS chưa có ảnh công khai nên dùng sơ đồ minh họa, không ghi số liệu giả.
import BrowserShot from './BrowserShot.vue'
import { useLocale } from '../../composables/useLocale.js'

defineProps({ project: { type: Object, required: true } })
const { t } = useLocale()
</script>

<template>
  <div class="visual" :class="`visual--${project.visual}`">
    <!-- Shortlink: ảnh dashboard web + huy hiệu app mobile -->
    <template v-if="project.visual === 'phone'">
      <BrowserShot :screen="project.screens[0]" />
      <div class="badge-card">
        <span class="badge-card__icon" aria-hidden="true">🔗</span>
        <span>
          <b>ShortLink Mobile</b>
          <small class="mono">React Native · Android APK (EAS)</small>
        </span>
      </div>
    </template>

    <!-- Nhiều ảnh thật xếp chồng -->
    <template v-else-if="project.visual === 'screens'">
      <div class="stack">
        <BrowserShot v-for="screen in project.screens" :key="screen.src" :screen="screen" class="stack__item" />
      </div>
    </template>

    <!-- A/B Testing: sơ đồ chia traffic -->
    <div v-else-if="project.visual === 'ab'" class="diagram" role="img" :aria-label="t({ vi: 'Sơ đồ minh họa thử nghiệm A/B chia traffic giữa hai biến thể qua nhiều pha', en: 'Diagram of a multi-phase A/B test splitting traffic between two variants' })">
      <div class="diagram__head mono">
        <span>{{ t({ vi: 'Thử nghiệm', en: 'Experiment' }) }}</span>
        <span class="diagram__phase">{{ t({ vi: 'Pha 1 → Pha 2', en: 'Phase 1 → Phase 2' }) }}</span>
      </div>
      <div class="split" aria-hidden="true">
        <span class="split__a">A</span>
        <span class="split__b">B</span>
      </div>
      <div class="variants" aria-hidden="true">
        <div v-for="v in ['A', 'B']" :key="v" class="variant" :class="`variant--${v}`">
          <span class="mono">{{ t({ vi: 'Biến thể', en: 'Variant' }) }} {{ v }}</span>
          <div class="variant__bars"><i v-for="n in 6" :key="n" /></div>
        </div>
      </div>
      <div class="diagram__foot">
        <span class="chip">template + macro → JS</span>
        <span class="chip">CDN · TOTP</span>
        <span class="chip">FDR 0,05</span>
      </div>
    </div>

    <!-- Box Svelte: trang báo minh họa với sticky bar, quiz và sticky bottom -->
    <div v-else-if="project.visual === 'boxes'" class="article" role="img" :aria-label="t({ vi: 'Minh họa trang báo có box sticky bar, box quiz giữa bài và sticky bottom', en: 'Illustration of a news article with a sticky bar, an in-article quiz and a sticky bottom box' })">
      <div class="article__sticky" aria-hidden="true"><span class="mono">sticky</span></div>
      <div class="article__body" aria-hidden="true">
        <i class="w90 h" /><i class="w70 h" />
        <i class="w100" /><i class="w95" /><i class="w80" />
        <div class="quiz">
          <span class="quiz__tag mono">Quiz</span>
          <i class="w85 dark" />
          <div class="quiz__opts"><span>A</span><span class="is-picked">B</span></div>
        </div>
        <i class="w100" /><i class="w90" /><i class="w60" />
      </div>
      <div class="article__bottom" aria-hidden="true">
        <span class="mono">sticky bottom</span><b>CTA</b>
      </div>
    </div>

    <!-- CMS: trình sửa landing trực tiếp (bấm để sửa, kéo đổi thứ tự) -->
    <div v-else-if="project.visual === 'cms'" class="cms" role="img" :aria-label="t({ vi: 'Minh họa CMS: thanh menu quản trị và trình sửa landing trực tiếp, một khối đang được chọn để sửa và đổi thứ tự', en: 'CMS illustration: admin menu and an on-page landing editor with one block selected for editing and reordering' })">
      <div class="cms__bar" aria-hidden="true">
        <span class="cms__dots"><i /><i /><i /></span>
        <span class="mono cms__path">/admin/landing</span>
        <span class="cms__btn">{{ t({ vi: 'Xem trước', en: 'Preview' }) }}</span>
        <span class="cms__btn cms__btn--primary">{{ t({ vi: 'Lưu', en: 'Save' }) }}</span>
      </div>
      <div class="cms__body" aria-hidden="true">
        <nav class="cms__side">
          <span v-for="(item, n) in [
            { vi: 'Trang chủ', en: 'Home' },
            { vi: 'Landing', en: 'Landing' },
            { vi: 'Bài viết', en: 'Articles' },
            { vi: 'Hỏi đáp', en: 'FAQ' },
            { vi: 'Nhật ký', en: 'Activity' },
          ]" :key="n" :class="{ 'is-active': n === 1 }">{{ t(item) }}</span>
        </nav>
        <div class="cms__canvas">
          <div class="cms__hero"><i class="w70" /><i class="w45" /></div>
          <div class="cms__block is-selected">
            <span class="cms__tools mono">✎ {{ t({ vi: 'Sửa', en: 'Edit' }) }} <b>↑</b><b>↓</b></span>
            <i class="w85" /><i class="w60" />
          </div>
          <div class="cms__cards"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.visual {
  position: relative;
}

.badge-card {
  position: absolute;
  right: -12px;
  bottom: -22px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px 12px 12px;
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  background: color-mix(in srgb, var(--bg-elev) 88%, transparent);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow);
}

.badge-card__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: #2563eb;
  font-size: 18px;
}

.badge-card b {
  display: block;
  font-size: 14px;
}

.badge-card small {
  color: var(--faint);
  font-size: 11px;
}

.stack {
  display: grid;
}

.stack__item {
  grid-area: 1 / 1;
  align-self: start;
}

.stack__item:first-child {
  width: 88%;
}

.stack__item:nth-child(2) {
  width: 70%;
  margin: 30% 0 0 30%;
}

/* A/B diagram */
.diagram,
.article {
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  background: var(--bg-elev);
  box-shadow: var(--shadow-lg);
}

.diagram {
  display: grid;
  gap: 18px;
  padding: 24px;
}

.diagram__head {
  display: flex;
  justify-content: space-between;
  color: var(--faint);
  font-size: 12px;
}

.diagram__phase {
  color: var(--violet);
}

.split {
  display: flex;
  height: 44px;
  overflow: hidden;
  border-radius: 12px;
  font: 700 14px/44px var(--font-mono);
  color: #fff;
  text-align: center;
}

.split__a {
  flex: 1;
  background: linear-gradient(120deg, #7c3aed, #8b5cf6);
}

.split__b {
  flex: 1;
  background: linear-gradient(120deg, #0891b2, #22d3ee);
}

.variants {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.variant {
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--card);
  color: var(--muted);
  font-size: 12px;
}

.variant__bars {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 64px;
  margin-top: 10px;
}

.variant__bars i {
  flex: 1;
  border-radius: 4px 4px 2px 2px;
  background: var(--tone);
  opacity: 0.85;
}

.variant--A { --tone: #8b5cf6; }
.variant--B { --tone: #22d3ee; }

.variant__bars i:nth-child(1) { height: 40%; }
.variant__bars i:nth-child(2) { height: 55%; }
.variant__bars i:nth-child(3) { height: 48%; }
.variant__bars i:nth-child(4) { height: 70%; }
.variant__bars i:nth-child(5) { height: 62%; }
.variant__bars i:nth-child(6) { height: 80%; }
.variant--B .variant__bars i:nth-child(odd) { height: 66%; }

.diagram__foot {
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Article mock */
.article {
  position: relative;
  padding: 26px 26px 76px 64px;
  overflow: hidden;
}

.article__sticky {
  position: absolute;
  top: 26px;
  left: 14px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 150px;
  border-radius: 10px;
  background: linear-gradient(180deg, #16a34a, #0ea5e9);
  color: #fff;
  font-size: 10px;
  writing-mode: vertical-rl;
  animation: nudge 3s ease-in-out infinite;
}

@keyframes nudge {
  50% {
    transform: translateX(4px);
  }
}

.article__body {
  display: grid;
  gap: 9px;
}

.article__body > i,
.quiz i {
  display: block;
  height: 8px;
  border-radius: 4px;
  background: var(--chip);
  border: 1px solid var(--border);
}

.article__body > i.h {
  height: 14px;
  background: var(--border-strong);
}

.w60 { width: 60%; }
.w70 { width: 70%; }
.w80 { width: 80%; }
.w85 { width: 85%; }
.w90 { width: 90%; }
.w95 { width: 95%; }
.w100 { width: 100%; }

.quiz {
  margin: 8px 0;
  padding: 16px;
  border-radius: 14px;
  background: linear-gradient(140deg, rgba(124, 58, 237, 0.16), rgba(8, 145, 178, 0.14));
  border: 1px solid var(--border-strong);
}

.quiz__tag {
  display: inline-block;
  margin-bottom: 10px;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--violet);
  color: #fff;
  font-size: 10px;
}

.quiz i.dark {
  height: 10px;
  background: var(--border-strong);
}

.quiz__opts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 12px;
}

.quiz__opts span {
  padding: 8px;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  background: var(--card);
  font: 600 12px/1 var(--font-mono);
  text-align: center;
}

.quiz__opts .is-picked {
  border-color: var(--violet);
  color: var(--violet);
}

.article__bottom {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-radius: 12px;
  background: linear-gradient(120deg, #1d4ed8, #7c3aed);
  color: #fff;
  font-size: 11px;
}

.article__bottom b {
  padding: 4px 10px;
  border-radius: 8px;
  background: #fff;
  color: #1d4ed8;
  font-size: 11px;
}

/* CMS mock */
.cms {
  overflow: hidden;
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  background: var(--bg-elev);
  box-shadow: var(--shadow-lg);
}

.cms__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 11px;
}

.cms__dots {
  display: flex;
  gap: 5px;
}

.cms__dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--border-strong);
}

.cms__path {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--faint);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.cms__btn {
  padding: 5px 10px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  color: var(--muted);
  font-weight: 600;
}

.cms__btn--primary {
  border-color: transparent;
  background: var(--brand-grad);
  color: #fff;
}

.cms__body {
  display: grid;
  grid-template-columns: 30% minmax(0, 1fr);
  min-height: 300px;
}

.cms__side {
  display: grid;
  align-content: start;
  gap: 4px;
  padding: 14px 10px;
  border-right: 1px solid var(--border);
  background: var(--card);
}

.cms__side span {
  overflow: hidden;
  padding: 8px 10px;
  border-radius: 8px;
  color: var(--muted);
  font-size: 12px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.cms__side .is-active {
  background: color-mix(in srgb, var(--violet) 16%, transparent);
  color: var(--violet);
  font-weight: 600;
}

.cms__canvas {
  display: grid;
  align-content: start;
  gap: 14px;
  padding: 18px;
}

.cms__canvas i {
  display: block;
  height: 8px;
  border-radius: 4px;
  background: var(--chip);
  border: 1px solid var(--border);
}

.cms__hero {
  display: grid;
  gap: 8px;
  padding: 22px 16px;
  border-radius: 12px;
  background: linear-gradient(130deg, rgba(124, 58, 237, 0.22), rgba(8, 145, 178, 0.18));
}

.cms__hero i {
  height: 12px;
  border: 0;
  background: color-mix(in srgb, var(--text) 30%, transparent);
}

.cms__block {
  position: relative;
  display: grid;
  gap: 8px;
  padding: 16px;
  border-radius: 12px;
}

.cms__block.is-selected {
  outline: 2px dashed var(--violet);
  outline-offset: 2px;
  background: color-mix(in srgb, var(--violet) 7%, transparent);
  animation: pick 3.2s ease-in-out infinite;
}

@keyframes pick {
  50% {
    outline-color: var(--cyan);
  }
}

.cms__tools {
  position: absolute;
  top: -14px;
  right: 10px;
  display: flex;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 7px;
  background: var(--violet);
  color: #fff;
  font-size: 10px;
}

.cms__tools b {
  padding: 0 3px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.22);
}

.cms__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.cms__cards span {
  height: 54px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--card);
}

.w45 { width: 45%; }

@media (prefers-reduced-motion: reduce) {
  .cms__block.is-selected {
    animation: none;
  }
}
</style>
