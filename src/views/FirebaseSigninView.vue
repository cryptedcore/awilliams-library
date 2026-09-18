<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">
        <div class="auth-card">
          <h1 class="text-center mb-2">Firebase Sign In</h1>
          <p class="text-center text-muted mb-4">
            Sign in with a registered Firebase account.
          </p>

          <div
            v-if="route.query.registered === 'true'"
            class="alert alert-success"
          >
            Registration successful. You can now sign in.
          </div>

          <div
            v-if="route.query.denied === 'true'"
            class="alert alert-warning"
          >
            Access denied. Please sign in to open that page.
          </div>

          <div v-if="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
          </div>

          <div v-if="successMessage" class="alert alert-success">
            <strong>{{ successMessage }}</strong>
            <div>Email: {{ signedInEmail }}</div>
            <div>Role: {{ signedInRole }}</div>
          </div>

          <form @submit.prevent="signInUser">
            <div class="mb-3">
              <label for="signInEmail" class="form-label">
                Email address
              </label>
              <input
                id="signInEmail"
                v-model.trim="email"
                type="email"
                class="form-control"
                autocomplete="email"
                required
              />
            </div>

            <div class="mb-4">
              <label for="signInPassword" class="form-label">
                Password
              </label>
              <input
                id="signInPassword"
                v-model="password"
                type="password"
                class="form-control"
                autocomplete="current-password"
                required
              />
            </div>

            <div class="d-grid gap-2">
              <button
                type="submit"
                class="btn btn-primary"
                :disabled="isLoading"
              >
                {{ isLoading ? 'Signing in...' : 'Sign in via Firebase' }}
              </button>

              <button
                v-if="successMessage"
                type="button"
                class="btn btn-outline-primary"
                @click="continueToApp"
              >
                Continue to the application
              </button>
            </div>
          </form>

          <p class="text-center mt-4 mb-0">
            Need an account?
            <RouterLink to="/FireRegister">
              Register here
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/init'

const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const successMessage = ref('')
const signedInEmail = ref('')
const signedInRole = ref('')
const isLoading = ref(false)

const getFriendlyError = (errorCode) => {
  const messages = {
    'auth/invalid-email':
      'Please enter a valid email address.',
    'auth/invalid-credential':
      'The email address or password is incorrect.',
    'auth/user-disabled':
      'This Firebase account has been disabled.',
    'auth/too-many-requests':
      'Too many attempts were made. Please try again later.',
    'auth/network-request-failed':
      'The Firebase request failed. Check your internet connection.'
  }

  return messages[errorCode] || `Sign-in failed: ${errorCode}`
}

const signInUser = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  isLoading.value = true

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    signedInEmail.value = userCredential.user.email
    signedInRole.value =
      userCredential.user.displayName || 'Member'

    successMessage.value = 'Firebase sign-in successful.'

    console.log(
      'Current Firebase user:',
      userCredential.user
    )

    console.log(
      'Current Firebase role:',
      signedInRole.value
    )

    password.value = ''
  } catch (error) {
    console.error('Firebase sign-in error:', error)
    errorMessage.value = getFriendlyError(error.code)
  } finally {
    isLoading.value = false
  }
}

const continueToApp = () => {
  const destination =
    typeof route.query.redirect === 'string'
      ? route.query.redirect
      : '/'

  router.push(destination)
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