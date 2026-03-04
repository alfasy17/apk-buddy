# 🚀 Supabase Integration - Buddy App

Project Buddy App sekarang sudah terhubung dengan Supabase untuk database, authentication, dan storage.

## 📚 Dokumentasi

### 🚀 Installation
- **[INSTALL_SUPABASE.md](INSTALL_SUPABASE.md)** - Install & setup dalam 5 menit (MULAI DI SINI!)

### Quick Start
- **[SUPABASE_QUICKSTART.md](SUPABASE_QUICKSTART.md)** - Panduan cepat untuk mulai menggunakan Supabase

### Setup Lengkap
- **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)** - Dokumentasi lengkap setup Supabase dari awal
  - Buat project Supabase
  - Setup database schema
  - Konfigurasi authentication
  - Setup storage buckets
  - Row Level Security policies

### Contoh Implementasi
- **[SUPABASE_EXAMPLES.md](SUPABASE_EXAMPLES.md)** - Contoh code untuk berbagai fitur
  - Login & Sign Up
  - Create & Read Posts
  - Upload Images
  - Real-time Chat
  - Follow/Unfollow
  - Search Users

### Troubleshooting
- **[SUPABASE_TROUBLESHOOTING.md](SUPABASE_TROUBLESHOOTING.md)** - Solusi untuk masalah umum
  - Authentication errors
  - Database issues
  - Storage problems
  - Performance optimization

## 📁 File yang Sudah Dibuat

### Core Files
```
lib/
├── supabase.ts              # Supabase client & types
├── auth.ts                  # Authentication functions
└── supabase-helpers.ts      # Helper functions untuk CRUD operations

.env.local.example           # Template environment variables
```

### Dokumentasi
```
SUPABASE_README.md           # File ini - overview & navigation
SUPABASE_QUICKSTART.md       # Quick start guide
SUPABASE_SETUP.md            # Setup lengkap
SUPABASE_EXAMPLES.md         # Contoh implementasi
SUPABASE_TROUBLESHOOTING.md  # Troubleshooting guide
```

## 🎯 Fitur yang Tersedia

### ✅ Authentication
- Login dengan email & password
- Sign up user baru
- Get current user
- Logout
- Demo mode (fallback tanpa Supabase)

### ✅ Posts Management
- Create post dengan upload image
- Get posts (feed)
- Get user posts
- Delete post
- Like/unlike post
- Add comments
- Get comments

### ✅ Stories
- Create story dengan upload image
- Get active stories (24 jam)
- Get user stories
- Auto-expire setelah 24 jam

### ✅ Messaging
- Send message
- Get messages (chat history)
- Mark as read
- Real-time subscriptions

### ✅ Social Features
- Follow/unfollow users
- Check if following
- Get followers
- Get following
- Search users

### ✅ Storage
- Upload avatar
- Upload post images
- Upload story images
- Public access untuk images

### ✅ Real-time
- Real-time messages
- Real-time new posts
- Subscription management

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Supabase (5 menit)
```bash
# 1. Buat project di https://supabase.com
# 2. Copy credentials

# 3. Buat .env.local
cp .env.local.example .env.local

# 4. Edit .env.local dengan credentials Anda
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 5. Jalankan SQL schema dari SUPABASE_SETUP.md di Supabase SQL Editor
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Test
- Buka http://localhost:3000
- Sign up dengan email baru
- Atau gunakan demo accounts (jika Supabase belum setup)

## 📖 Cara Menggunakan

### Import Functions
```typescript
// Authentication
import { login, signUp, logout, getCurrentUser } from '@/lib/auth'

// Posts
import { createPost, getPosts, likePost } from '@/lib/supabase-helpers'

// Stories
import { createStory, getActiveStories } from '@/lib/supabase-helpers'

// Messages
import { sendMessage, getMessages } from '@/lib/supabase-helpers'

// Upload
import { uploadPostImage, uploadAvatar } from '@/lib/supabase-helpers'
```

### Contoh Penggunaan
```typescript
// Login
const result = await login('user@example.com', 'password')

// Create Post
const user = await getCurrentUser()
const imageUrl = await uploadPostImage(user.id, imageFile)
await createPost(user.id, 'Caption here', imageUrl)

// Get Posts
const posts = await getPosts(20)

// Like Post
await likePost(user.id, postId)
```

Lihat [SUPABASE_EXAMPLES.md](SUPABASE_EXAMPLES.md) untuk contoh lengkap.

## 🎨 Database Schema

### Tables
- `users` - User profiles
- `posts` - User posts dengan images
- `stories` - Stories (24 jam)
- `messages` - Chat messages
- `likes` - Post likes
- `comments` - Post comments
- `follows` - Follow relationships

### Storage Buckets
- `avatars` - User profile pictures
- `posts` - Post images
- `stories` - Story images

### Features
- Row Level Security (RLS) enabled
- Auto-increment likes/comments count
- Auto-expire stories setelah 24 jam
- Real-time subscriptions
- Indexes untuk performance

## 🔧 Development Mode

### Demo Accounts (Fallback)
Jika Supabase belum dikonfigurasi, app masih bisa berjalan dengan demo accounts:

```
Email: demo@buddy.com
Password: demo123

Email: alex@buddy.com
Password: alex123

Email: sarah@buddy.com
Password: sarah123
```

### Switch ke Supabase
1. Setup environment variables di `.env.local`
2. Jalankan database schema
3. Restart development server
4. App otomatis akan menggunakan Supabase

## 📝 Next Steps

### Implementasi di Pages
1. Update `app/login/page.tsx` untuk menggunakan Supabase auth
2. Update `app/home/page.tsx` untuk load posts dari database
3. Update `app/create/page.tsx` untuk upload ke storage
4. Update `app/chat/page.tsx` untuk real-time messaging
5. Update `app/profile/page.tsx` untuk follow/unfollow

Lihat contoh implementasi di [SUPABASE_EXAMPLES.md](SUPABASE_EXAMPLES.md)

### Additional Features
- [ ] Notifications system
- [ ] Post comments UI
- [ ] Story creation UI
- [ ] Profile edit dengan avatar upload
- [ ] Search functionality
- [ ] Infinite scroll untuk posts
- [ ] Image optimization
- [ ] Push notifications

## 🆘 Butuh Bantuan?

### Dokumentasi
1. Baca [SUPABASE_QUICKSTART.md](SUPABASE_QUICKSTART.md) untuk quick start
2. Lihat [SUPABASE_EXAMPLES.md](SUPABASE_EXAMPLES.md) untuk contoh code
3. Check [SUPABASE_TROUBLESHOOTING.md](SUPABASE_TROUBLESHOOTING.md) untuk solusi masalah

### Resources
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)
- [Next.js + Supabase Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

## ✨ Features Highlights

### 🔐 Authentication
- Email/password authentication
- Secure session management
- Protected routes
- Demo mode untuk testing

### 💾 Database
- PostgreSQL database
- Row Level Security
- Auto-generated IDs
- Timestamps
- Foreign key relationships

### 📦 Storage
- Image upload
- Public/private buckets
- File size limits
- CDN delivery

### ⚡ Real-time
- Live chat messages
- Live post updates
- WebSocket connections
- Auto-reconnect

### 🎯 Type Safety
- TypeScript support
- Database types
- Type-safe queries
- Auto-completion

## 🎉 Ready to Go!

Project sudah siap untuk development dengan Supabase. Mulai dengan membaca [SUPABASE_QUICKSTART.md](SUPABASE_QUICKSTART.md) dan ikuti langkah-langkahnya.

Happy coding! 🚀
