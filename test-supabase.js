// Test Supabase Connection
// Jalankan dengan: node test-supabase.js

require('dotenv').config({ path: '.env.local' })

console.log('Testing Supabase Connection...\n')

console.log('Environment Variables:')
console.log('SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log('SUPABASE_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Found ✓' : 'Missing ✗')
console.log('')

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.error('❌ Environment variables not found!')
  console.log('Make sure .env.local file exists and contains:')
  console.log('NEXT_PUBLIC_SUPABASE_URL=...')
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=...')
  process.exit(1)
}

const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function testConnection() {
  try {
    console.log('Testing database connection...')
    
    // Test 1: Check if users table exists
    const { data, error } = await supabase
      .from('users')
      .select('count')
      .limit(1)
    
    if (error) {
      console.error('❌ Error:', error.message)
      if (error.message.includes('relation') || error.message.includes('does not exist')) {
        console.log('\n💡 Solution: Run the SQL schema in Supabase SQL Editor')
        console.log('   File: setup-database.sql or supabase-schema.sql')
      }
      return
    }
    
    console.log('✅ Connection successful!')
    console.log('✅ Users table exists')
    
    // Test 2: Check auth
    console.log('\nTesting auth...')
    const { data: authData, error: authError } = await supabase.auth.getSession()
    
    if (authError) {
      console.error('❌ Auth error:', authError.message)
    } else {
      console.log('✅ Auth working')
    }
    
    console.log('\n🎉 Supabase is connected and ready!')
    
  } catch (err) {
    console.error('❌ Unexpected error:', err.message)
  }
}

testConnection()
