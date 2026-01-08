import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

AOS.init({
    duration: 800,
    mirror: true,
    once: false,
})

app.use(router)

app.mount('#app')