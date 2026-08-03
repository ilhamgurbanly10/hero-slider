import { createApp } from 'vue'
import App from './App.vue'
import HeroSlider from "i-hero-slider";
import "i-hero-slider/dist/style.css";
createApp(App).use(HeroSlider).mount('#app')
