// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/login/LoginView.vue'
import MainLayout from '@/views/layout/MainLayout.vue'
import DashboardView from '@/views/dashboard/DashboardView.vue'
import UserView from '@/views/user/UserView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      component: LoginView  // 登录页组件
    },
    {
      path: '/',
      component: MainLayout,  // 主布局组件
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          component: DashboardView  // 看板页组件
        },
        {
          path: 'user',
          component: UserView
        }
      ]
    }
  ]
})

export default router
