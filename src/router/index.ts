import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/home/home.vue'),
    },
    {
      path: '/profile/story/:id',
      name: 'profile-story',
      component: () => import('@/pages/profile/story/story.vue'),
    },
    {
      path: '/profile/character/:id',
      name: 'profile-character',
      component: () => import('@/pages/profile/character/character.vue'),
    }
  ],
})

export default router
