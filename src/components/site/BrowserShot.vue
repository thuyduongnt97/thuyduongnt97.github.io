<script setup>
import { useLightbox } from '../../composables/useLightbox.js'
import { useLocale } from '../../composables/useLocale.js'

const props = defineProps({ screen: { type: Object, required: true } })
const { t } = useLocale()
const { open } = useLightbox()
const base = import.meta.env?.BASE_URL ?? '/'
const src = `${base}${props.screen.src}`
</script>

<template>
  <button
    type="button"
    class="shot"
    :aria-label="t({ vi: 'Phóng to ảnh: ', en: 'Enlarge image: ' }) + t(screen.caption)"
    @click="open({ src, alt: t(screen.alt), caption: t(screen.caption) })"
  >
    <span class="shot__bar" aria-hidden="true"><i /><i /><i /><b class="mono">{{ t(screen.caption) }}</b></span>
    <img :src="src" :alt="t(screen.alt)" loading="lazy" decoding="async" />
  </button>
</template>

<style scoped>
.shot {
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  background: var(--bg-elev);
  box-shadow: var(--shadow-lg);
  cursor: zoom-in;
  text-align: left;
  transition: transform 0.5s var(--ease);
}

.shot:hover {
  transform: translateY(-4px) scale(1.01);
}

.shot__bar {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border);
}

.shot__bar i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--border-strong);
}

.shot__bar b {
  margin-left: 8px;
  color: var(--faint);
  font-size: 11px;
  font-weight: 500;
}

.shot img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
}
</style>
