<script setup>
import { timeline } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'

const { t } = useLocale()
const kinds = {
  ship: { vi: 'Ra mắt', en: 'Shipped' },
  role: { vi: 'Vai trò', en: 'Role' },
  award: { vi: 'Giải thưởng', en: 'Award' },
}
</script>

<template>
  <section id="journey" class="section container journey">
    <div class="journey__intro" v-reveal>
      <p class="eyebrow">02 · {{ t({ vi: 'Hành trình', en: 'Journey' }) }}</p>
      <h2 class="section-title">{{ t({ vi: '7+ năm, một mạch sản phẩm', en: '7+ years of shipping' }) }}</h2>
      <p class="section-lead">
        {{ t({ vi: 'Từ lập trình viên PHP ở trường đại học đến làm chủ sản phẩm Web, Mobile và bản đồ số tại VCCorp.', en: 'From PHP developer at my university to owning web, mobile and map products at VCCorp.' }) }}
      </p>
      <ul class="legend">
        <li v-for="(label, kind) in kinds" :key="kind" :class="`k-${kind}`"><i aria-hidden="true" />{{ t(label) }}</li>
      </ul>
    </div>

    <ol class="steps">
      <li v-for="(step, i) in timeline" :key="i" class="step" :class="`k-${step.kind}`" v-reveal="Math.min(i, 6) * 40">
        <span class="step__dot" aria-hidden="true" />
        <p class="step__date mono">
          {{ step.date }}
          <span class="sr-only"> · {{ t(kinds[step.kind]) }}</span>
        </p>
        <h3 class="step__title">{{ t(step.title) }}</h3>
        <p v-if="step.text" class="step__text">{{ t(step.text) }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.journey {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 64px;
}

.journey__intro {
  position: sticky;
  top: 110px;
  align-self: start;
}

.journey__intro .section-lead {
  margin-top: 18px;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
  color: var(--muted);
  font-size: 14px;
}

.legend li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legend i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--k);
}

.k-ship { --k: #8b5cf6; }
.k-role { --k: #22d3ee; }
.k-award { --k: #f59e0b; }

.steps {
  position: relative;
  margin: 0;
  padding: 0 0 0 32px;
  list-style: none;
}

.steps::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 6px;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(180deg, #8b5cf6, #22d3ee 60%, transparent);
  opacity: 0.5;
}

.step {
  position: relative;
  padding: 0 0 30px;
}

.step__dot {
  position: absolute;
  top: 6px;
  left: -32px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 3px solid var(--bg);
  background: var(--k);
  box-shadow: 0 0 0 1px var(--k);
}

.step__date {
  margin: 0;
  color: var(--k);
  font-size: 12.5px;
  font-weight: 600;
}

.step__title {
  margin: 4px 0 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.step__text {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 15px;
}

@media (max-width: 900px) {
  .journey {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .journey__intro {
    position: static;
  }
}
</style>
