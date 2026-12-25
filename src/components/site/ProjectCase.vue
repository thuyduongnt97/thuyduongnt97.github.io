<script setup>
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import ProjectVisual from './ProjectVisual.vue'
import { useLocale } from '../../composables/useLocale.js'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, required: true },
})

const { t, pick, isEn } = useLocale()
const VISIBLE = 3
const expanded = ref(false)
const bullets = computed(() => pick(props.project.bullets.vi, props.project.bullets.en))
const shown = computed(() => (expanded.value ? bullets.value : bullets.value.slice(0, VISIBLE)))
const number = computed(() => String(props.index + 1).padStart(2, '0'))
</script>

<template>
  <article :id="`project-${project.id}`" class="case" :class="{ 'case--flip': index % 2 === 1 }">
    <div class="case__copy" v-reveal>
      <p class="case__meta mono">
        <span class="case__num">{{ number }}</span>
        <span>{{ t(project.period) }}</span>
        <span class="case__sep" aria-hidden="true">/</span>
        <span>{{ t(project.kicker) }}</span>
      </p>
      <h3 class="case__title">{{ t(project.title) }}</h3>

      <div class="case__metric">
        <span class="case__metric-value grad-text">{{ isEn && project.metric.valueEn ? project.metric.valueEn : project.metric.value }}</span>
        <span class="case__metric-label">{{ t(project.metric.label) }}</span>
      </div>

      <ul class="case__bullets">
        <!-- Nội dung tĩnh do chủ trang viết trong src/data/cv.js -->
        <li v-for="(bullet, i) in shown" :key="i" v-html="bullet" />
      </ul>
      <button
        v-if="bullets.length > VISIBLE"
        type="button"
        class="case__more"
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      >
        {{ expanded ? t({ vi: 'Thu gọn', en: 'Show less' }) : t({ vi: `Xem thêm ${bullets.length - VISIBLE} ý`, en: `Show ${bullets.length - VISIBLE} more` }) }}
      </button>

      <ul class="case__stack" :aria-label="t({ vi: 'Công nghệ', en: 'Tech stack' })">
        <li v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</li>
      </ul>

      <div v-if="project.links.length" class="case__links">
        <a v-for="link in project.links" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer">
          {{ isEn && link.labelEn ? link.labelEn : link.label }}
          <AppIcon name="arrow-up-right" :size="15" />
        </a>
      </div>
    </div>

    <div class="case__visual" v-reveal="120">
      <ProjectVisual :project="project" />
    </div>
  </article>
</template>

<style scoped>
.case {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
  padding: 56px 0;
  border-top: 1px solid var(--border);
}

.case--flip .case__copy {
  order: 2;
}

.case__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin: 0;
  color: var(--faint);
  font-size: 12.5px;
}

.case__num {
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--brand-grad);
  color: #fff;
  font-weight: 600;
}

.case__sep {
  opacity: 0.5;
}

.case__title {
  margin: 16px 0 0;
  font-size: clamp(26px, 2.8vw, 36px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.case__metric {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-top: 22px;
  padding: 16px 18px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--card);
}

.case__metric-value {
  font-size: 34px;
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.case__metric-label {
  color: var(--muted);
  font-size: 15px;
}

.case__bullets {
  display: grid;
  gap: 12px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.case__bullets li {
  position: relative;
  padding-left: 22px;
  color: var(--muted);
  font-size: 15.5px;
  line-height: 1.6;
}

.case__bullets li::before {
  content: '';
  position: absolute;
  top: 0.62em;
  left: 2px;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--brand-grad);
  transform: rotate(45deg);
}

.case__bullets :deep(strong) {
  color: var(--text);
  font-weight: 600;
}

.case__more {
  margin-top: 12px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--violet);
  font: 600 14px var(--font-sans);
  cursor: pointer;
}

.case__more:hover {
  text-decoration: underline;
}

/* Màn cảm ứng: nới vùng bấm lên ~40px mà không đổi bố cục nhìn thấy. */
@media (pointer: coarse) {
  .case__more {
    min-height: 40px;
    margin-top: 2px;
  }

  .case__links {
    gap: 0 20px;
    margin-top: 12px;
  }

  .case__links a {
    min-height: 40px;
    border-bottom-color: transparent;
    background: linear-gradient(var(--border-strong), var(--border-strong)) left calc(50% + 11px) / 100% 1px no-repeat;
  }
}

.case__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.case__links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 22px;
}

.case__links a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-bottom: 1px solid var(--border-strong);
  color: var(--text);
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s;
}

.case__links a:hover {
  border-color: var(--violet);
  color: var(--violet);
}

@media (max-width: 960px) {
  .case {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding: 44px 0;
  }

  .case--flip .case__copy {
    order: 0;
  }
}
</style>
