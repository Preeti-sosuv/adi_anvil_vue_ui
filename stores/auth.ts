export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = computed(() => !!user.value)
  
  function login(userData: any) {
    user.value = userData
  }

  function logout() {
    user.value = null
  }

  return { user, isAuthenticated, login, logout }
})