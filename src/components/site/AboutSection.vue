<script setup>
import { awards, education, workStyle } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'

const { t } = useLocale()
</script>

<template>
  <section id="about" class="section container">
    <div class="section-head" v-reveal>
      <div>
        <p class="eyebrow">04 · {{ t({ vi: 'Cách mình làm việc', en: 'How I work' }) }}</p>
        <h2 class="section-title">{{ t({ vi: 'Làm chủ sản phẩm, không chỉ làm task', en: 'Owning products, not just tickets' }) }}</h2>
      </div>
    </div>

    <div class="bento">
      <article v-for="(item, i) in workStyle" :key="item.id" class="card principle" v-reveal="i * 60">
        <span class="principle__num mono">0{{ i + 1 }}</span>
        <h3>{{ t(item.title) }}</h3>
        <p>{{ t(item.text) }}</p>
      </article>

      <article class="card award" v-reveal="120">
        <p class="mono award__label">{{ t({ vi: 'Giải thưởng', en: 'Recognition' }) }}</p>
        <p class="award__big"><span class="grad-text">3×</span></p>
        <h3>{{ t(awards.title) }}</h3>
        <ul class="award__years">
          <li v-for="year in awards.years" :key="year" class="chip">{{ year }}</li>
        </ul>
      </article>

      <article class="card edu" v-reveal="180">
        <p class="mono award__label">{{ t({ vi: 'Học vấn', en: 'Education' }) }} · {{ education.period }}</p>
        <h3>{{ t(education.degree) }}</h3>
        <p class="edu__school">{{ t(education.school) }}</p>
        <p class="edu__note">{{ t(education.note) }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.bento {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.principle,
.award,
.edu {
  padding: 26px;
}

.principle__num {
  color: var(--violet);
  font-size: 13px;
  font-weight: 600;
}

.bento h3 {
  margin: 14px 0 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.principle p,
.edu__note {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 15px;
}

.award {
  grid-column: span 2;
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas:
    'label label'
    'big title'
    'big years';
  align-items: center;
  column-gap: 24px;
  background:
    radial-gradient(circle at 0% 100%, var(--glow-a), transparent 60%),
    var(--card);
}

.award__label {
  grid-area: label;
  margin: 0;
  color: var(--faint);
  font-size: 12.5px;
}

.award__big {
  grid-area: big;
  margin: 8px 0 0;
  font-size: 84px;
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.05em;
}

.award h3 {
  grid-area: title;
  align-self: end;
}

.award__years {
  grid-area: years;
  align-self: start;
  display: flex;
  gap: 8px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
}

.edu {
  grid-column: span 2;
  background:
    radial-gradient(circle at 100% 0%, var(--glow-b), transparent 60%),
    var(--card);
}

.edu h3 {
  margin-top: 12px;
}

.edu__school {
  margin: 4px 0 0;
  font-weight: 500;
}

@media (max-width: 980px) {
  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .bento {
    grid-template-columns: minmax(0, 1fr);
  }

  .award,
  .edu {
    grid-column: auto;
  }
}
</style>
