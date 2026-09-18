<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">
        <div class="auth-card text-center">
          <h1 class="mb-3">Firebase Logout</h1>

          <div v-if="currentUser">
            <p class="mb-1">
              Signed in as:
              <strong>{{ currentUser.email }}</strong>
            </p>

            <p class="mb-4">
              Role:
              <strong>
                {{ currentUser.displayName || 'Member' }}
              </strong>
            </p>

            <button
              class="btn btn-danger"
              :disabled="isLoading"
              @click="logoutUser"
            >
              {{ isLoading ? 'Logging out...' : 'Log out of Firebase' }}
            </button>
          </div>

          <div v-else>
            <div class="alert alert-success">
              {{ logoutMessage }}
            </div>

            <RouterLink
              to="/FireLogin"
              class="btn btn-primary"
            >
              Return to Firebase Login
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onUnmounted, ref } from 'vue'
import {
  onAuthStateChanged,
  signOut
} from 'firebase/auth'
import { auth } from '../firebase/init'

const currentUser = ref(auth.currentUser)
const isLoading = ref(false)
const logoutMessage = ref(
  'No Firebase user is currently signed in.'
)

const stopAuthListener = onAuthStateChanged(
  auth,
  (user) => {
    currentUser.value = user

    console.log(
      'Current Firebase user on logout page:',
      user
    )
  }
)

onUnmounted(() => {
  stopAuthListener()
})

const logoutUser = async () => {
  isLoading.value = true

  console.log(
    'Current Firebase user before logout:',
    auth.currentUser
  )

  try {
    await signOut(auth)

    console.log(
      'Current Firebase user after logout:',
      auth.currentUser
    )

    logoutMessage.value =
      'Logout successful. The current Firebase user is now null.'
  } catch (error) {
    console.error('Firebase logout error:', error)
    logoutMessage.value =
      `Logout failed: ${error.code}`
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.auth-card {
  padding: 2rem;
  border: 1px solid #dee2e6;
  border-radius: 1rem;
  background: white;
  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.08);
}
</style>