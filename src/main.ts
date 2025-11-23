import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

import App from './App.vue'


const app = createApp(App)

const store = createPinia();
store.use(piniaPluginPersistedstate); //持久化
app.use(store);

import router from './router'
app.use(router)

app.mount('#app')
