import {
  createRouter,
  createWebHistory
} from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import AccessDeniedView from '../views/AccessDeniedView.vue'
import FirebaseRegisterView from '../views/FirebaseRegisterView.vue'
import FirebaseSigninView from '../views/FirebaseSigninView.vue'
import FirebaseLogoutView from '../views/FirebaseLogoutView.vue'

import { auth } from '../firebase/init'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/FireRegister',
    alias: '/firebase-register',
    name: 'FirebaseRegister',
    component: FirebaseRegisterView,
    meta: {
      requiresGuest: true
    }
  },
  {
    path: '/FireLogin',
    alias: '/firebase-login',
    name: 'FirebaseSignIn',
    component: FirebaseSigninView,
    meta: {
      requiresGuest: true
    }
  },
  {
    path: '/FireLogout',
    alias: '/firebase-logout',
    name: 'FirebaseLogout',
    component: FirebaseLogoutView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/login',
    redirect: {
      name: 'FirebaseSignIn'
    }
  },
  {
    path: '/access-denied',
    name: 'AccessDenied',
    component: AccessDeniedView
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/access-denied'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to) => {
  await auth.authStateReady()

  const currentUser = auth.currentUser

  if (to.meta.requiresAuth && !currentUser) {
    return {
      name: 'FirebaseSignIn',
      query: {
        redirect: to.fullPath,
        denied: 'true'
      }
    }
  }

  if (to.meta.requiresGuest && currentUser) {
    return {
      name: 'Home'
    }
  }

  return true
})

export default router