import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'

import LayoutMain from "../layouts/LayoutMain.vue";
import LayoutAuth from "../layouts/LayoutAuth.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      component: LayoutAuth,
      children: [
        { path: "", name: "Login", component: LoginView }
      ],
    },
    {
      path: "/",
      component: LayoutMain,
      children: [
        { path: "", name: "Home", component: HomeView }
      ],
    },
  ]
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("auth") === "true";

  if (to.name !== "Login" && !isAuthenticated) {
    next("/login");
  } else {
    next();
  }
});

export default router
