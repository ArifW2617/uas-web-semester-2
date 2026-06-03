import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import DestinasiView from '../views/DestinasiView.vue'
import KulinerView from '../views/KulinerView.vue'
import BudayaView from '../views/BudayaView.vue'
import RencanaView from '../views/RencanaView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/tentang',
      redirect: '/',
    },
    {
      path: '/destinasi',
      name: 'destinasi',
      component: DestinasiView,
    },
    {
      path: '/kuliner',
      name: 'kuliner',
      component: KulinerView,
    },
    {
      path: '/budaya',
      name: 'budaya',
      component: BudayaView,
    },
    {
      path: '/rencana',
      name: 'rencana',
      component: RencanaView,
    },
  ],
})

export default router
