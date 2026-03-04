# Quick Start - Supabase Integration

Panduan cepat untuk mulai menggunakan Supabase di Buddy App.

## Langkah Cepat

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Supabase Project
1. Buka https://supabase.com dan buat project baru
2. Copy Project URL dan Anon Key dari Settings > API

### 3. Setup Environment Variables
```bash
# Buat file .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Setup Database
Copy dan jalankan SQL dari `SUPABASE_SETUP.md` bagian "Setup Database Schema" di Supabase SQL Editor.

### 5. Jalankan App
```bash
npm run dev
```

## File yang Sudah Dibuat

✅ `lib/supabase.ts` - Supabase client configuration
✅ `lib/auth.ts` - Authentication functions (login, signup, logout)
✅ `lib/supabase-helpers.ts` - Helper functions untuk semua operations
✅ `.env.local.example` - Template environment variables

## Cara Menggunakan

### Authentication
```typescript
import { login, signUp, logout, getCurrentUser } from '@/lib/auth'

// Login
const result = await login('user@example.com', 'password')

// Sign Up
const result = await signUp('user@example.com', 'password', 'Name', 'username')

// Get Current User
const user = await getCurrentUser()

// Logout
await logout()
```

### Posts
```typescript
import { createPost, getPosts, likePost, unlikePost } from '@/lib/supabase-helpers'

// Create Post
const post = await createPost(userId, 'Caption here', imageUrl)

// Get Posts
const posts = await getPosts(20)

// Like Post
await likePost(userId, postId)

// Unlike Post
await unlikePost(userId, postId)
```

### Stories
```typescript
import { createStory, getActiveStories } from '@/lib/supabase-helpers'

// Create Story
const story = await createStory(userId, imageUrl)

// Get Active Stories
const stories = await getActiveStories()
```

### Messages
```typescript
import { sendMessage, getMessages, subscribeToMessages } from '@/lib/supabase-helpers'

// Send Message
await sendMessage(senderId, receiverId, 'Hello!')

// Get Messages
const messages = await getMessages(userId1, userId2)

// Subscribe to Real-time Messages
const subscription = subscribeToMessages(userId, (message) => {
  console.log('New message:', message)
})
```

### Upload Images
```typescript
import { uploadPostImage, uploadAvatar, uploadStoryImage } from '@/lib/supabase-helpers'

// Upload Post Image
const imageUrl = await uploadPostImage(userId, file)

// Upload Avatar
const avatarUrl = await uploadAvatar(userId, file)

// Upload Story Image
const storyUrl = await uploadStoryImage(userId, file)
```

### Follow/Unfollow
```typescript
import { followUser, unfollowUser, checkIfFollowing } from '@/lib/supabase-helpers'

// Follow User
await followUser(followerId, followingId)

// Unfollow User
await unfollowUser(followerId, followingId)

// Check if Following
const isFollowing = await checkIfFollowing(followerId, followingId)
```

## Mode Demo (Fallback)

Jika Supabase belum dikonfigurasi, app masih bisa berjalan dengan demo accounts:

```
Email: demo@buddy.com
Password: demo123

Email: alex@buddy.com
Password: alex123

Email: sarah@buddy.com
Password: sarah123
```

## Troubleshooting

### "Invalid API key"
- Pastikan `.env.local` sudah dibuat
- Restart development server: `npm run dev`

### "relation does not exist"
- Jalankan SQL schema di Supabase SQL Editor
- Check Database > Tables di Supabase dashboard

### "Row Level Security policy violation"
- Pastikan RLS policies sudah dibuat
- User harus login terlebih dahulu

## Next Steps

Lihat `SUPABASE_SETUP.md` untuk dokumentasi lengkap dan detail implementasi.

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [Next.js + Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
