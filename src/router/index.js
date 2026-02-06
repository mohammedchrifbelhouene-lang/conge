import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '../views/Login.vue';
import EmployeDashboard from '../views/EmployeDashboard.vue';
import AdminDashboard from '../views/AdminDashboard.vue';
import AjouterEmploye from '../views/AjouterEmploye.vue';
import ModifierEmploye from '../views/ModifierEmploye.vue';

const routes = [
  { path: '/', component: LoginPage },
  { path: '/employe', component: EmployeDashboard },
  { path: '/admin', component: AdminDashboard },
  { path: '/ajouter-employe', component: AjouterEmploye },
  { 
    path: '/modifier-employe/:id', 
    component: ModifierEmploye,
    props: true // Permet de passer les paramètres de route comme props
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;