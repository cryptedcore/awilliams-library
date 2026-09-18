<template>
  <header class="site-header">
    <nav
      class="site-navigation"
      aria-label="Main navigation"
    >
      <RouterLink
        to="/"
        class="navigation-link"
        exact-active-class="navigation-link-active"
      >
        Home
      </RouterLink>

      <RouterLink
        to="/about"
        class="navigation-link"
        exact-active-class="navigation-link-active"
      >
        About
      </RouterLink>

      <template v-if="!currentUser">
        <RouterLink
          to="/FireRegister"
          class="navigation-link"
          exact-active-class="navigation-link-active"
        >
          Register
        </RouterLink>

        <RouterLink
          to="/FireLogin"
          class="navigation-link"
          exact-active-class="navigation-link-active"
        >
          Firebase Login
        </RouterLink>
      </template>

      <template v-else>
        <span class="role-badge">
          {{ currentRole }}
        </span>

        <RouterLink
          to="/FireLogout"
          class="navigation-link"
          exact-active-class="navigation-link-active"
        >
          Logout
        </RouterLink>
      </template>
    </nav>
  </header>
</template>

<script setup>
import {
  computed,
  onUnmounted,
  ref
} from 'vue'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase/init'

const currentUser = ref(auth.currentUser)

const currentRole = computed(() => {
  return currentUser.value?.displayName || 'Member'
})

const stopAuthListener = onAuthStateChanged(
  auth,
  (user) => {
    currentUser.value = user
  }
)

onUnmounted(() => {
  stopAuthListener()
})
</script>

<style scoped>
.site-header {
  padding: 1.5rem 1rem 0.5rem;
}

.site-navigation {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.navigation-link {
  padding: 0.65rem 1rem;
  color: #0d6efd;
  text-decoration: none;
  border-radius: 0.5rem;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.navigation-link:hover {
  color: #084298;
  background-color: #e9f2ff;
}

.navigation-link-active {
  color: white;
  background-color: #0d6efd;
}

.navigation-link-active:hover {
  color: white;
  background-color: #0b5ed7;
}

.role-badge {
  padding: 0.45rem 0.75rem;
  color: #146c43;
  background-color: #d1e7dd;
  border: 1px solid #a3cfbb;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
}
</style>