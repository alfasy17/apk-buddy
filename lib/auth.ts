// Demo accounts untuk testing
export const demoAccounts = [
  {
    email: 'demo@buddy.com',
    password: 'demo123',
    name: 'Demo User',
    username: 'demouser'
  },
  {
    email: 'alex@buddy.com',
    password: 'alex123',
    name: 'Alex Johnson',
    username: 'alexj'
  },
  {
    email: 'sarah@buddy.com',
    password: 'sarah123',
    name: 'Sarah Wilson',
    username: 'sarahw'
  }
]

export function validateLogin(email: string, password: string) {
  const user = demoAccounts.find(
    account => account.email === email && account.password === password
  )
  
  if (user) {
    // Simpan user data ke localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('currentUser', JSON.stringify({
        email: user.email,
        name: user.name,
        username: user.username
      }))
    }
    return { success: true, user }
  }
  
  return { success: false, error: 'Email atau password salah' }
}

export function getCurrentUser() {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem('currentUser')
    return userStr ? JSON.parse(userStr) : null
  }
  return null
}

export function logout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('currentUser')
  }
}
