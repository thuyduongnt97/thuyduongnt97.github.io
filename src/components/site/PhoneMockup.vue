<script setup>
// Minh họa giao diện app ShortLink Mobile (màu, tab và bố cục theo app thật).
// Không hiển thị số liệu: các cột biểu đồ và dòng chữ chỉ là khung minh họa.
import { useLocale } from '../../composables/useLocale.js'

const { isEn } = useLocale()
const bars = [38, 52, 44, 70, 58, 86, 64]
const tabs = [
  { vi: 'Trang chủ', en: 'Home', active: true },
  { vi: 'Links', en: 'Links' },
  { vi: '', en: '', plus: true },
  { vi: 'Chiến dịch', en: 'Campaigns' },
  { vi: 'Tài khoản', en: 'Account' },
]
</script>

<template>
  <div class="phone" role="img" :aria-label="isEn ? 'Illustration of the ShortLink Mobile app home screen' : 'Minh họa màn hình Trang chủ của app ShortLink Mobile'">
    <div class="phone__frame">
      <div class="phone__notch" />
      <div class="screen">
        <div class="screen__status"><span>9:41</span><span class="screen__dots">●●●</span></div>
        <div class="screen__head">
          <div>
            <p class="screen__hello">{{ isEn ? 'Hello' : 'Xin chào' }} 👋</p>
            <p class="screen__title">{{ isEn ? 'Home' : 'Trang chủ' }}</p>
          </div>
          <span class="screen__avatar">TD</span>
        </div>

        <div class="screen__card screen__card--chart">
          <div class="screen__row">
            <span class="screen__label">{{ isEn ? 'Clicks' : 'Lượt click' }}</span>
            <span class="screen__seg"><b>{{ isEn ? '7 days' : '7 ngày' }}</b><i>{{ isEn ? '30 days' : '30 ngày' }}</i></span>
          </div>
          <div class="screen__bars">
            <span v-for="(h, i) in bars" :key="i" :style="{ height: h + '%', animationDelay: i * 90 + 'ms' }" />
          </div>
        </div>

        <div class="screen__card">
          <span class="screen__label">{{ isEn ? 'Top links' : 'Top link' }}</span>
          <div v-for="n in 3" :key="n" class="screen__link">
            <span class="screen__fav">🔗</span>
            <span class="screen__lines"><i :style="{ width: 90 - n * 12 + '%' }" /><i class="short" /></span>
          </div>
        </div>

        <div class="screen__tabs">
          <span v-for="(tab, i) in tabs" :key="i" class="screen__tab" :class="{ 'is-active': tab.active, 'is-plus': tab.plus }">
            <template v-if="tab.plus">+</template>
            <template v-else><em />{{ isEn ? tab.en : tab.vi }}</template>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone {
  --app-primary: #2563eb;
  width: 272px;
  aspect-ratio: 9 / 18.6;
  filter: drop-shadow(0 40px 60px rgba(30, 20, 80, 0.45));
}

.phone__frame {
  position: relative;
  height: 100%;
  padding: 10px;
  border-radius: 46px;
  background: linear-gradient(145deg, #2b2d36, #0c0d11);
  box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.14);
}

.phone__notch {
  position: absolute;
  top: 18px;
  left: 50%;
  z-index: 2;
  width: 84px;
  height: 22px;
  border-radius: 999px;
  background: #0a0a0d;
  transform: translateX(-50%);
}

.screen {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  padding: 12px 14px 0;
  overflow: hidden;
  border-radius: 37px;
  background: #f8fafc;
  color: #0f172a;
  font-family: var(--font-sans);
}

.screen__status {
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
  font-size: 11px;
  font-weight: 600;
}

.screen__dots {
  letter-spacing: -2px;
  font-size: 8px;
}

.screen__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.screen__hello {
  margin: 0;
  color: #64748b;
  font-size: 11px;
}

.screen__title {
  margin: 0;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.screen__avatar {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #eff6ff;
  color: var(--app-primary);
  font-size: 11px;
  font-weight: 700;
}

.screen__card {
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  background: #fff;
}

.screen__card--chart {
  background: linear-gradient(160deg, #2563eb, #1d4ed8);
  border-color: transparent;
  color: #fff;
}

.screen__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.screen__label {
  font-size: 11px;
  font-weight: 600;
  opacity: 0.85;
}

.screen__seg {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.16);
  font-size: 9px;
}

.screen__seg b,
.screen__seg i {
  padding: 2px 6px;
  border-radius: 6px;
  font-style: normal;
}

.screen__seg b {
  background: #fff;
  color: var(--app-primary);
}

.screen__bars {
  display: flex;
  align-items: flex-end;
  gap: 7px;
  height: 86px;
  margin-top: 12px;
}

.screen__bars span {
  flex: 1;
  border-radius: 6px 6px 3px 3px;
  background: linear-gradient(180deg, #fff, rgba(255, 255, 255, 0.45));
  transform-origin: bottom;
  animation: grow 1.2s var(--ease) both;
}

@keyframes grow {
  from {
    transform: scaleY(0.1);
  }
}

.screen__link {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

.screen__fav {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 9px;
  background: #eff6ff;
  font-size: 12px;
}

.screen__lines {
  display: grid;
  flex: 1;
  gap: 5px;
}

.screen__lines i {
  height: 7px;
  border-radius: 4px;
  background: #e2e8f0;
}

.screen__lines i.short {
  width: 40%;
  background: #f1f5f9;
}

.screen__tabs {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin: auto -14px 0;
  padding: 10px 8px 20px;
  border-top: 1px solid #e2e8f0;
  background: #fff;
}

.screen__tab {
  display: grid;
  justify-items: center;
  gap: 3px;
  color: #94a3b8;
  font-size: 8.5px;
  font-weight: 600;
}

.screen__tab em {
  width: 16px;
  height: 16px;
  border-radius: 5px;
  background: currentColor;
  opacity: 0.35;
}

.screen__tab.is-active {
  color: var(--app-primary);
}

.screen__tab.is-active em {
  opacity: 1;
}

.screen__tab.is-plus {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-top: -18px;
  border-radius: 14px;
  background: var(--app-primary);
  color: #fff;
  font-size: 22px;
  font-weight: 400;
  box-shadow: 0 8px 18px -6px rgba(37, 99, 235, 0.7);
}
</style>
