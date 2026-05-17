// Simple auth library for client-side session management
export function setSession(user) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('lumina_user', JSON.stringify(user))
  }
}

export function getSession() {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('lumina_user')
    return user ? JSON.parse(user) : null
  }
  return null
}

export function logout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('lumina_user')
    window.location.href = '/'
  }
}

export function isAdmin() {
  const user = getSession()
  return user?.role === 'ADMIN'
}
