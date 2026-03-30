import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/buffet',
    },
    {
      path: '/buffet',
      name: 'BuffetOrder',
      component: () => import('@/views/BuffetOrderPage.vue'),
      meta: { title: '自助餐報餐' },
    },
    {
      path: '/bento',
      name: 'BentoOrder',
      component: () => import('@/views/BentoOrderPage.vue'),
      meta: { title: '便當報餐' },
    },
    {
      path: '/set-meal',
      name: 'SetMealOrder',
      component: () => import('@/views/SetMealOrderPage.vue'),
      meta: { title: '套餐報餐' },
    },
  ],
})

export default router
