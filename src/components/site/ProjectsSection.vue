<script setup>
import AppIcon from './AppIcon.vue'
import ProjectCase from './ProjectCase.vue'
import { otherProjects, projects } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'

const { t } = useLocale()
</script>

<template>
  <section id="projects" class="section container">
    <div class="section-head" v-reveal>
      <div>
        <p class="eyebrow">01 · {{ t({ vi: 'Dự án', en: 'Work' }) }}</p>
        <h2 class="section-title">{{ t({ vi: 'Sản phẩm mình đã xây', en: 'Products I have built' }) }}</h2>
      </div>
      <p class="section-lead">
        {{ t({ vi: 'Năm dự án tiêu biểu tại VCCorp, kèm vai trò, số liệu và link minh họa. Nội dung khớp với CV.', en: 'Five key projects at VCCorp with my role, results and live samples, matching my CV.' }) }}
      </p>
    </div>

    <ProjectCase v-for="(project, index) in projects" :key="project.id" :project="project" :index="index" />

    <div class="others">
      <h3 class="others__title" v-reveal>{{ t({ vi: 'Dự án khác', en: 'Other work' }) }}</h3>
      <div class="others__grid">
        <article v-for="(item, i) in otherProjects" :key="item.id" class="card other" v-reveal="i * 80">
          <span class="other__icon" aria-hidden="true"><AppIcon :name="item.icon" :size="20" /></span>
          <h4>{{ t(item.title) }}</h4>
          <p>{{ t(item.text) }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.others {
  padding-top: 56px;
  border-top: 1px solid var(--border);
}

.others__title {
  margin: 0 0 24px;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.others__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.other {
  padding: 24px;
  transition: transform 0.3s var(--ease), border-color 0.3s;
}

.other:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
}

.other__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--chip);
  color: var(--violet);
}

.other h4 {
  margin: 18px 0 0;
  font-size: 17px;
  font-weight: 700;
}

.other p {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 14.5px;
}

@media (max-width: 860px) {
  .others__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
