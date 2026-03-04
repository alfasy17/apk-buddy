# Supabase Troubleshooting Guide

Solusi untuk masalah umum saat menggunakan Supabase.

## Authentication Issues

### Error: "Invalid API key"

**Penyebab:**
- Environment variables tidak terbaca
- API key salah atau expired

**Solusi:**
```bash
# 1. Pastikan file .env.local ada
ls -la .env.local

# 2. Check isi file
cat .env.local

# 3. Restart development server
npm run dev
```

### Error: "Email not confirmed"

**Penyebab:**
- Email confirmation diaktifkan di Supabase

**Solusi:**
1. Buka Supabase Dashboard
2. Authentication > Providers > Email
3. Disable "Confirm email" untuk development
4. Atau check email untuk confirmation link

### Error: "User already registered"

**Penyebab:**
- Email sudah digunakan

**Solusi:**
```typescript
// Tambahkan error handling
const result = await signUp(email, password, name, username)
if (!result.success) {
  if (result.error.includes('already registered')) {
    alert('Email sudah terdaftar. Silakan login.')
  }
}
```

## Database Issues

### Error: "relation does not exist"

**Penyebab:**
- Table belum dibuat di database

**Solusi:**
1. Buka Supabase Dashboard > SQL Editor
2. Copy SQL dari `SUPABASE_SETUP.md`
3. Jalankan semua SQL commands
4. Verify di Database > Tables

### Error: "column does not exist"

**Penyebab:**
- Schema tidak match dengan code

**Solusi:**
```sql
-- Check table structure
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'your_table_name';

-- Add missing column
ALTER TABLE your_table_name 
ADD COLUMN column_name data_type;
```

### Error: "Row Level Security policy violation"

**Penyebab:**
- RLS policies belum dibuat atau salah konfigurasi
- User tidak authenticated

**Solusi:**
```sql
-- Check existing policies
SELECT * FROM pg_policies WHERE tablename = 'your_table';

-- Disable RLS temporarily untuk testing (JANGAN di production!)
ALTER TABLE your_table DISABLE ROW LEVEL SECURITY;

-- Atau tambahkan policy yang benar
CREATE POLICY "Allow all for testing" ON your_table
  FOR ALL USING (true);
```

**Best Practice:**
```typescript
// Pastikan user authenticated sebelum query
const user = await getCurrentUser()
if (!user) {
  router.push('/login')
  return
}

// Baru lakukan query
const posts = await getPosts()
```

## Storage Issues

### Error: "Bucket not found"

**Penyebab:**
- Storage bucket belum dibuat

**Solusi:**
1. Buka Supabase Dashboard > Storage
2. Create new bucket: `avatars`, `posts`, `stories`
3. Set sebagai public bucket
4. Add storage policies

### Error: "Storage policy violation"

**Penyebab:**
- Storage policies belum dikonfigurasi

**Solusi:**
```sql
-- Allow public read
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'your_bucket');

-- Allow authenticated upload
CREATE POLICY "Authenticated Upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'your_bucket' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);
```

### Error: "File too large"

**Penyebab:**
- File melebihi limit (default 50MB)

**Solusi:**
```typescript
// Compress image sebelum upload
const compressImage = async (file: File): Promise<File> => {
  // Implementasi image compression
  // Bisa pakai library seperti browser-image-compression
}

// Atau check size
if (file.size > 5 * 1024 * 1024) { // 5MB
  alert('File terlalu besar. Max 5MB')
  return
}
```

## Realtime Issues

### Subscription tidak menerima updates

**Penyebab:**
- Realtime tidak enabled untuk table
- Channel name conflict

**Solusi:**
1. Enable Realtime di Supabase Dashboard
   - Database > Replication
   - Enable untuk table yang diinginkan

2. Check subscription code:
```typescript
// Pastikan channel name unique
const channel = supabase
  .channel(`messages-${userId}`) // Unique channel name
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'messages',
    filter: `receiver_id=eq.${userId}`
  }, (payload) => {
    console.log('New message:', payload)
  })
  .subscribe()

// Cleanup
return () => {
  channel.unsubscribe()
}
```

### Memory leak dari subscriptions

**Penyebab:**
- Subscription tidak di-cleanup

**Solusi:**
```typescript
useEffect(() => {
  const subscription = subscribeToMessages(userId, handleMessage)

  // PENTING: Cleanup saat component unmount
  return () => {
    subscription.unsubscribe()
  }
}, [userId])
```

## Performance Issues

### Query terlalu lambat

**Solusi:**
```sql
-- 1. Add indexes
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX idx_messages_receiver ON messages(receiver_id, created_at);

-- 2. Use select specific columns
-- JANGAN: SELECT *
-- GUNAKAN: SELECT id, caption, image_url
```

```typescript
// 3. Implement pagination
const getPosts = async (page = 0, limit = 20) => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .range(page * limit, (page + 1) * limit - 1)
    .order('created_at', { ascending: false })

  return data
}

// 4. Use limit
const { data } = await supabase
  .from('posts')
  .select('*')
  .limit(20) // Jangan load semua data sekaligus
```

### Too many re-renders

**Penyebab:**
- useEffect dependencies tidak benar

**Solusi:**
```typescript
// SALAH: Infinite loop
useEffect(() => {
  loadPosts()
}, [posts]) // posts berubah setiap render

// BENAR: Load sekali
useEffect(() => {
  loadPosts()
}, []) // Empty dependency array

// BENAR: Load saat userId berubah
useEffect(() => {
  loadPosts()
}, [userId])
```

## Development Tips

### Debug Supabase Queries

```typescript
// Enable logging
const { data, error } = await supabase
  .from('posts')
  .select('*')

console.log('Query result:', { data, error })

// Check network tab di browser DevTools
// Lihat request/response dari Supabase
```

### Test dengan Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link project
supabase link --project-ref your-project-ref

# Run migrations locally
supabase db reset

# Generate TypeScript types
supabase gen types typescript --local > lib/database.types.ts
```

### Use TypeScript Types

```typescript
// Generate types dari Supabase
import { Database } from '@/lib/database.types'

type Post = Database['public']['Tables']['posts']['Row']
type PostInsert = Database['public']['Tables']['posts']['Insert']
type PostUpdate = Database['public']['Tables']['posts']['Update']

// Type-safe queries
const { data } = await supabase
  .from('posts')
  .select('*')
  .returns<Post[]>()
```

## Common Mistakes

### 1. Lupa await async functions
```typescript
// SALAH
const posts = getPosts() // Returns Promise, bukan data

// BENAR
const posts = await getPosts()
```

### 2. Tidak handle errors
```typescript
// SALAH
const posts = await getPosts()
setPosts(posts)

// BENAR
try {
  const posts = await getPosts()
  setPosts(posts)
} catch (error) {
  console.error('Error:', error)
  alert('Gagal load posts')
}
```

### 3. Hardcode user ID
```typescript
// SALAH
const posts = await getUserPosts('123')

// BENAR
const user = await getCurrentUser()
if (user) {
  const posts = await getUserPosts(user.id)
}
```

### 4. Tidak cleanup subscriptions
```typescript
// SALAH
useEffect(() => {
  subscribeToMessages(userId, handleMessage)
}, [])

// BENAR
useEffect(() => {
  const subscription = subscribeToMessages(userId, handleMessage)
  return () => subscription.unsubscribe()
}, [userId])
```

## Getting Help

### Check Supabase Logs
1. Dashboard > Logs
2. Filter by error level
3. Check timestamp saat error terjadi

### Supabase Status
- https://status.supabase.com
- Check jika ada downtime

### Community Support
- [Supabase Discord](https://discord.supabase.com)
- [GitHub Discussions](https://github.com/supabase/supabase/discussions)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/supabase)

## Quick Fixes

### Reset Everything
```bash
# 1. Clear browser storage
# DevTools > Application > Storage > Clear site data

# 2. Restart dev server
npm run dev

# 3. Re-run database migrations
# Copy SQL dari SUPABASE_SETUP.md dan jalankan lagi
```

### Test Connection
```typescript
// Test Supabase connection
const testConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('count')
      .single()
    
    console.log('Connection OK:', data)
  } catch (error) {
    console.error('Connection failed:', error)
  }
}
```

### Verify Environment Variables
```typescript
// Add di page untuk debug
console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log('Has Anon Key:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
```

## Prevention

### Best Practices Checklist

- [ ] Environment variables di .env.local
- [ ] .env.local di .gitignore
- [ ] Database schema sudah dijalankan
- [ ] RLS policies sudah dibuat
- [ ] Storage buckets sudah dibuat
- [ ] Error handling di semua async functions
- [ ] Loading states untuk UX
- [ ] Cleanup subscriptions di useEffect
- [ ] Type checking dengan TypeScript
- [ ] Test authentication flow
- [ ] Test CRUD operations
- [ ] Monitor Supabase dashboard logs

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Status](https://status.supabase.com)
- [Community Discord](https://discord.supabase.com)
