'use client'

export default function TestEnvPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const hasAnonKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6">🔍 Environment Variables Test</h1>
        
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <h2 className="font-semibold text-gray-700">Supabase URL:</h2>
            <p className="text-sm font-mono bg-gray-100 p-2 rounded mt-1">
              {supabaseUrl || '❌ Not found'}
            </p>
            {supabaseUrl === 'https://demo.supabase.co' && (
              <p className="text-red-600 text-sm mt-2">⚠️ Still using demo URL!</p>
            )}
            {supabaseUrl && supabaseUrl !== 'https://demo.supabase.co' && (
              <p className="text-green-600 text-sm mt-2">✅ Real Supabase URL detected</p>
            )}
          </div>

          <div className="border-l-4 border-green-500 pl-4">
            <h2 className="font-semibold text-gray-700">Supabase Anon Key:</h2>
            <p className="text-sm font-mono bg-gray-100 p-2 rounded mt-1">
              {hasAnonKey ? '✅ Found (hidden for security)' : '❌ Not found'}
            </p>
          </div>

          <div className="border-l-4 border-purple-500 pl-4">
            <h2 className="font-semibold text-gray-700">Status:</h2>
            {supabaseUrl && supabaseUrl !== 'https://demo.supabase.co' && hasAnonKey ? (
              <div className="text-green-600 font-semibold mt-2">
                ✅ Supabase is configured correctly!
              </div>
            ) : (
              <div className="text-red-600 font-semibold mt-2">
                ❌ Supabase not configured properly
              </div>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded p-4 mt-6">
            <h3 className="font-semibold text-yellow-800 mb-2">💡 Troubleshooting:</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>1. Make sure .env.local file exists in root folder</li>
              <li>2. Check .env.local contains NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY</li>
              <li>3. Restart development server after editing .env.local</li>
              <li>4. Clear browser cache and reload</li>
            </ul>
          </div>

          <div className="mt-6">
            <a 
              href="/signup" 
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
            >
              Go to Sign Up
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
