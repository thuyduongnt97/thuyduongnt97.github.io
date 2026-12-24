<script setup>
import { nextTick, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import { useLightbox } from '../../composables/useLightbox.js'
import { useLocale } from '../../composables/useLocale.js'

const { current, close } = useLightbox()
const { t } = useLocale()
const dialog = ref(null)

watch(current, async (image) => {
  await nextTick()
  if (!dialog.value) return
  if (image && !dialog.value.open) dialog.value.showModal()
  if (!image && dialog.value.open) dialog.value.close()
})

function onClick(event) {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <dialog ref="dialog" class="lightbox" :aria-label="current ? current.caption : ''" @close="close" @click="onClick">
    <figure v-if="current" class="lightbox__figure">
      <img :src="current.src" :alt="current.alt" />
      <figcaption class="mono">{{ current.caption }}</figcaption>
    </figure>
    <button type="button" class="lightbox__close" :aria-label="t({ vi: 'Đóng ảnh', en: 'Close image' })" @click="close">
      <AppIcon name="close" :size="22" />
    </button>
  </dialog>
</template>

<style scoped>
.lightbox {
  /* Tailwind preflight đặt margin: 0 cho mọi phần tử, làm mất margin: auto mặc định
     căn giữa <dialog> modal: phải đặt lại, nếu không ảnh dính góc trên bên trái. */
  inset: 0;
  margin: auto;
  width: min(1200px, 94vw);
  max-height: 92vh;
  padding: 0;
  border: 0;
  background: transparent;
  overflow: visible;
}

.lightbox::backdrop {
  background: rgba(5, 6, 10, 0.82);
  backdrop-filter: blur(6px);
}

.lightbox__figure {
  margin: 0;
}

.lightbox__figure img {
  width: 100%;
  max-height: 84vh;
  object-fit: contain;
  border-radius: 16px;
  box-shadow: 0 40px 120px rgba(0, 0, 0, 0.6);
}

.lightbox__figure figcaption {
  margin-top: 12px;
  color: #c9cdd8;
  font-size: 13px;
  text-align: center;
}

.lightbox__close {
  position: absolute;
  top: -18px;
  right: -18px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: #111;
  cursor: pointer;
}

@media (max-width: 640px) {
  .lightbox__close {
    top: -54px;
    right: 0;
  }
}
</style>
