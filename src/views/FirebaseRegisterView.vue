<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">
        <div class="auth-card">
          <h1 class="text-center mb-2">Firebase Registration</h1>
          <p class="text-center text-muted mb-4">
            Create a library account with a Firebase role.
          </p>

          <div v-if="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
          </div>

          <form @submit.prevent="registerUser">
            <div class="mb-3">
              <label for="registerEmail" class="form-label">
                Email address
              </label>
              <input
                id="registerEmail"
                v-model.trim="email"
                type="email"
                class="form-control"
                autocomplete="email"
                required
              />
            </div>

            <div class="mb-3">
              <label for="registerPassword" class="form-label">
                Password
              </label>
              <input
                id="registerPassword"
                v-model="password"
                type="password"
                class="form-control"
                autocomplete="new-password"
                minlength="6"
                required
              />
              <div class="form-text">
                Use at least six characters.
              </div>
            </div>

            <div class="mb-4">
              <label for="registerRole" class="form-label">
                Account role
              </label>
              <select
                id="registerRole"
                v-model="role"
                class="form-select"
                required
              >
                <option disabled value="">Select a role</option>
                <option value="Member">Member</option>
                <option value="Librarian">Librarian</option>
              </select>
            </div>

            <div class="d-grid">
              <button
                type="submit"
                class="btn btn-primary"
                :disabled="isLoading"
              >
                {{ isLoading ? 'Creating account...' : 'Register with Firebase' }}
              </button>
            </div>
          </form>

          <p class="text-center mt-4 mb-0">
            Already registered?
            <RouterLink to="/FireLogin">Sign in here</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  createUserWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'
import { auth } from '../firebase/init'

const router = useRouter()

const email = ref('')
const password = ref('')
const role = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

const getFriendlyError = (errorCode) => {
  const messages = {
    'auth/email-already-in-use':
      'This email address is already registered.',
    'auth/invalid-email':
      'Please enter a valid email address.',
    'auth/weak-password':
      'The password must contain at least six characters.',
    'auth/network-request-failed':
      'The Firebase request failed. Check your internet connection.'
  }

  return messages[errorCode] || `Registration failed: ${errorCode}`
}

const registerUser = async () => {
  errorMessage.value = ''

  if (!role.value) {
    errorMessage.value = 'Please select an account role.'
    return
  }

  isLoading.value = true

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    await updateProfile(userCredential.user, {
      displayName: role.value
    })

    console.log('Firebase registered user:', {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      role: role.value
    })

    await signOut(auth)

    await router.push({
      name: 'FirebaseSignIn',
      query: { registered: 'true' }
    })
  } catch (error) {
    console.error('Firebase registration error:', error)
    errorMessage.value = getFriendlyError(error.code)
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