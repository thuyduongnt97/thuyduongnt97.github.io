<script setup>
import { ref } from 'vue'
import { useCountUp } from '../../composables/useCountUp.js'
import { useLocale } from '../../composables/useLocale.js'

const props = defineProps({ stat: { type: Object, required: true } })
const { t } = useLocale()
const el = ref(null)
const current = useCountUp(el, props.stat.value)
</script>

<template>
  <div ref="el" class="stat">
    <p class="stat__value">
      <span class="grad-text">{{ stat.prefix ?? '' }}{{ current }}{{ stat.suffix }}</span>
    </p>
    <p class="stat__label">{{ t(stat.label) }}</p>
  </div>
</template>

<style scoped>
.stat {
  padding: 28px 24px;
}

.stat__value {
  margin: 0;
  font-size: clamp(38px, 4vw, 52px);
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.stat__label {
  margin: 12px 0 0;
  color: var(--muted);
  font-size: 14.5px;
  line-height: 1.45;
}
</style>
