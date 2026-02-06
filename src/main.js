import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import store from './store'; // Importe le store

const app = createApp(App);
app.use(router);
app.use(store); // Utilise le store
app.mount('#app');