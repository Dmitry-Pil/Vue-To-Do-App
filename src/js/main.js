import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import App from '../App.vue'
import router from './router.js'

import '../scss/main.scss'

createApp(App)
  .use(createPinia())
  .use(router)
  .use(PrimeVue)
  .mount('#app')