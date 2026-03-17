const STORAGE_TOKEN = 'token'

export const clearLocalStorage = () => {
  localStorage.clear()
  console.warn('localStorage has been cleared')
}

export const getToken = () => localStorage.getItem(STORAGE_TOKEN)

export const setToken = (token: string) => {
  localStorage.setItem(STORAGE_TOKEN, token)
}

export const removeToken = () => {
  localStorage.removeItem(STORAGE_TOKEN)
  sessionStorage.removeItem(STORAGE_TOKEN)
}
export const removeUserInfo = () => {
  localStorage.removeItem('userInfo')
}
