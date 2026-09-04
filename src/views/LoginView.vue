<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-6 offset-md-3">
        <h1 class="text-center mb-4">Member Login</h1>

        <div
          v-if="showDeniedMessage"
          class="alert alert-warning"
        >
          Access denied. Please log in to view the About page.
        </div>

        <div
          v-if="errorMessage"
          class="alert alert-danger"
        >
          {{ errorMessage }}
        </div>

        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label for="login-username" class="form-label">
              Username
            </label>

            <input
              id="login-username"
              v-model="username"
              type="text"
              class="form-control"
              autocomplete="username"
            />
          </div>

          <div class="mb-3">
            <label for="login-password" class="form-label">
              Password
            </label>

            <input
              id="login-password"
              v-model="password"
              type="password"
              class="form-control"
              autocomplete="current-password"
            />
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-primary">
              Login
            </button>
          </div>
        </form>

        <div class="alert alert-info mt-4">
          <strong>Demonstration credentials</strong>
          <div>Username: libraryUser</div>
          <div>Password: Library123!</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../auth.js'

const username = ref('')
const password = ref('')
const errorMessage = ref('')

const route = useRoute()
const router = useRouter()

const showDeniedMessage = computed(() => {
  return route.query.denied === 'true'
})

const handleLogin = () => {
  errorMessage.value = ''

  const loginSuccessful = login(
    username.value,
    password.value
  )

  if (loginSuccessful) {
    const redirectPath =
      typeof route.query.redirect === 'string'
        ? route.query.redirect
        : '/about'

    router.push(redirectPath)
  } else {
    errorMessage.value = 'Incorrect username or password.'
  }
}
</script>