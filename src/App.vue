<script setup>
import { onMounted } from 'vue'
import SiteNav from './components/site/SiteNav.vue'
import HeroSection from './components/site/HeroSection.vue'
import StatsStrip from './components/site/StatsStrip.vue'
import ProjectsSection from './components/site/ProjectsSection.vue'
import JourneySection from './components/site/JourneySection.vue'
import SkillsSection from './components/site/SkillsSection.vue'
import AboutSection from './components/site/AboutSection.vue'
import ContactSection from './components/site/ContactSection.vue'
import ImageLightbox from './components/site/ImageLightbox.vue'
import { useLocale } from './composables/useLocale.js'

const { locale, t } = useLocale()

onMounted(() => {
  document.documentElement.lang = locale.value
})
</script>

<template>
  <a class="skip-link" href="#main">{{ t({ vi: 'Bỏ qua đến nội dung chính', en: 'Skip to main content' }) }}</a>
  <div class="ambient" aria-hidden="true" />
  <SiteNav />
  <main id="main">
    <HeroSection />
    <StatsStrip />
    <ProjectsSection />
    <JourneySection />
    <SkillsSection />
    <AboutSection />
  </main>
  <ContactSection />
  <ImageLightbox />
</template>
