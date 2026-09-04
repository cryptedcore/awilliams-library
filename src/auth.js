import { ref } from 'vue'

export const isAuthenticated = ref(
  sessionStorage.getItem('isAuthenticated') === 'true'
)

export const login = (username, password) => {
  const validUsername = 'libraryUser'
  const validPassword = 'Library123!'

  if (
    username === validUsername &&
    password === validPassword
  ) {
    isAuthenticated.value = true
    sessionStorage.setItem('isAuthenticated', 'true')
    return true
  }

  return false
}

export const logout = () => {
  isAuthenticated.value = false
  sessionStorage.removeItem('isAuthenticated')
}