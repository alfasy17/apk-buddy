import { supabase } from './supabase'

// Demo accounts untuk testing (fallback jika Supabase belum setup)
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

// Check if Supabase is configured
const isSupabaseConfigured = () => {
  return process.env.NEXT_PUBLIC_SUPABASE_URL && 
         process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://demo.supabase.co'
}

// Fallback: Demo login (untuk testing tanpa Supabase)
export function validateLogin(email: string, password: string) {
  const user = demoAccounts.find(
    account => account.email === email && account.password === password
  )
  
  if (user) {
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

// Login - prioritas Supabase dulu
export async function login(email: string, password: string) {
  // Kalau Supabase configured, coba Supabase dulu
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error

      if (data.user) {
        // Get user profile from database
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .single()

        return { 
          success: true, 
          user: profile || { 
            email: data.user.email,
            name: data.user.user_metadata?.name || '',
            username: data.user.user_metadata?.username || ''
          }
        }
      }
    } catch (error: any) {
      // Kalau error, fallback ke demo mode
      console.log('Supabase login failed, trying demo mode:', error.message)
    }
  }

  // Fallback ke demo mode
  const demoResult = validateLogin(email, password)
  if (demoResult.success) {
    return demoResult
  }

  return { success: false, error: 'Email atau password salah' }
}

// Sign up dengan Supabase
export async function signUp(email: string, password: string, name: string, username: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: 'Supabase belum dikonfigurasi. Gunakan demo accounts.' }
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          username
        }
      }
    })

    if (error) throw error

    if (data.user) {
      // Create user profile in database
      const { error: profileError } = await supabase
        .from('users')
        .insert([
          {
            id: data.user.id,
            email,
            name,
            username,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ])

      if (profileError) throw profileError

      return { success: true, user: data.user }
    }

    return { success: false, error: 'Sign up gagal' }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

// Get current user dari Supabase
export async function getCurrentUser() {
  // Fallback ke localStorage untuk demo mode dulu
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem('currentUser')
    if (userStr) {
      return JSON.parse(userStr)
    }
  }

  // Kalau Supabase configured, coba ambil dari Supabase
  if (!isSupabaseConfigured()) {
    return null
  }

  try {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      return profile
    }

    return null
  } catch (error) {
    return null
  }
}

// Logout
export async function logout() {
  try {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut()
    }
  } catch (error) {
    console.error('Logout error:', error)
  }
  
  if (typeof window !== 'undefined') {
    localStorage.removeItem('currentUser')
  }
}
