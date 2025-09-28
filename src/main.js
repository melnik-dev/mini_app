import '@/config/css/index.css'

import { VueTelegramPlugin } from 'vue-tg'
import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app
    .use(VueTelegramPlugin)
    .mount('#app')
