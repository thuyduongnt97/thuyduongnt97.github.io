<script setup>
import { skills } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'

const { t } = useLocale()
</script>

<template>
  <section id="skills" class="section container">
    <div class="section-head" v-reveal>
      <div>
        <p class="eyebrow">03 · {{ t({ vi: 'Kỹ năng', en: 'Skills' }) }}</p>
        <h2 class="section-title">{{ t({ vi: 'Công cụ mình dùng hằng ngày', en: 'My everyday toolkit' }) }}</h2>
      </div>
      <p class="section-lead">
        {{ t({ vi: 'Mỗi kỹ năng ở đây đều gắn với một dự án ở trên.', en: 'Every skill here maps to a project above.' }) }}
      </p>
    </div>

    <div class="skills">
      <article v-for="(group, i) in skills" :key="group.id" class="card skill" v-reveal="i * 60">
        <h3 class="skill__title"><span class="mono skill__idx">{{ String(i + 1).padStart(2, '0') }}</span>{{ t(group.title) }}</h3>
        <ul class="skill__items">
          <li v-for="item in group.items" :key="item" class="chip">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.skills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.skill {
  position: relative;
  padding: 26px;
  overflow: hidden;
  transition: border-color 0.3s, transform 0.3s var(--ease);
}

.skill::after {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 2px;
  background: var(--brand-grad);
  opacity: 0;
  transition: opacity 0.3s;
}

.skill:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
}

.skill:hover::after {
  opacity: 1;
}

.skill__title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  font-size: 19px;
  font-weight: 700;
}

.skill__idx {
  color: var(--faint);
  font-size: 12px;
  font-weight: 500;
}

.skill__items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 980px) {
  .skills {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .skills {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
