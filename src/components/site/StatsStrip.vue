<script setup>
import StatTile from './StatTile.vue'
import { stats } from '../../data/cv.js'
import { useLocale } from '../../composables/useLocale.js'

const { t } = useLocale()
</script>

<template>
  <section class="container stats-wrap" :aria-label="t({ vi: 'Số liệu nổi bật', en: 'Highlights' })">
    <div class="stats card" v-reveal>
      <StatTile v-for="stat in stats" :key="stat.id" :stat="stat" />
    </div>
  </section>
</template>

<style scoped>
.stats-wrap {
  margin-top: 56px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  overflow: hidden;
}

.stats > * + * {
  border-left: 1px solid var(--border);
}

@media (max-width: 1080px) {
  .stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .stats > * {
    border-left: 0 !important;
    border-top: 1px solid var(--border);
  }

  .stats > :nth-child(-n + 3) {
    border-top: 0;
  }

  .stats > :not(:nth-child(3n + 1)) {
    border-left: 1px solid var(--border) !important;
  }
}

@media (max-width: 600px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stats > * {
    border-left: 0 !important;
    border-top: 1px solid var(--border) !important;
  }

  .stats > :nth-child(-n + 2) {
    border-top: 0 !important;
  }

  .stats > :nth-child(2n) {
    border-left: 1px solid var(--border) !important;
  }
}
</style>
