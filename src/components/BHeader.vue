<template>
  <header class="site-header">
    <nav class="navigation">
      <RouterLink
        to="/"
        class="navigation-link"
        exact-active-class="active-link"
      >
        Home
      </RouterLink>

      <RouterLink
        to="/about"
        class="navigation-link"
        exact-active-class="active-link"
      >
        About
      </RouterLink>

      <RouterLink
        v-if="isLibrarian"
        to="/add-book"
        class="navigation-link"
        exact-active-class="active-link"
      >
        Add Books
      </RouterLink>

      <template v-if="currentUser">
        <span class="role-badge">
          {{ currentRole }}
        </span>

        <RouterLink
          to="/FireLogout"
          class="navigation-link"
          exact-active-class="active-link"
        >
          Logout
        </RouterLink>
      </template>

      <template v-else>
        <RouterLink
          to="/FireRegister"
          class="navigation-link"
          exact-active-class="active-link"
        >
          Register
        </RouterLink>

        <RouterLink
          to="/FireLogin"
          class="navigation-link"
          exact-active-class="active-link"
        >
          Firebase Login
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

const stopAuthListener = onAuthStateChanged(
  auth,
  (user) => {
    currentUser.value = user
  }
)

const currentRole = computed(
  () => currentUser.value?.displayName || 'Member'
)

const isLibrarian = computed(
  () => currentRole.value === 'Librarian'
)

onUnmounted(() => {
  stopAuthListener()
})
</script>

<style scoped>
.site-header {
  padding: 1.5rem 1rem;
}

.navigation {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.navigation-link {
  color: #0d6efd;
  text-decoration: none;
  padding: 0.65rem 1rem;
  border-radius: 0.5rem;
  font-size: 1.05rem;
}

.navigation-link:hover {
  background-color: #eef5ff;
}

.active-link {
  color: white;
  background-color: #0d6efd;
}

.active-link:hover {
  color: white;
  background-color: #0b5ed7;
}

.role-badge {
  color: #146c43;
  background-color: #d1e7dd;
  border: 1px solid #a3cfbb;
  border-radius: 999px;
  padding: 0.55rem 1rem;
  font-weight: 600;
}
</style>