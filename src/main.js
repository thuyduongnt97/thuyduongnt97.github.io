import { createApp } from 'vue'
import './assets/style.css'
import App from './App.vue'
import { reveal } from './composables/reveal.js'
import { trackCvClicks } from './analytics.js'

createApp(App).directive('reveal', reveal).mount('#app')
trackCvClicks()
