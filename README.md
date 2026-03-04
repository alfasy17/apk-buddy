# Buddy - Social Media App

Modern social media application built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Features

✨ **Core Features:**
- Welcome screen with smooth animations
- 3-step onboarding flow
- Authentication (Login & Sign Up)
- Home feed with posts
- Stories feature with auto-progression
- Real-time chat/messaging
- Search & Explore
- User profiles
- Notifications

🎨 **UI/UX Features:**
- Smooth animations with Framer Motion
- Responsive design
- Like & save posts with animations
- Story viewer with progress bars
- Online status indicators
- Trending topics
- User suggestions
- Bottom navigation

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Images:** Next/Image with Unsplash & DiceBear
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage

## Getting Started

### 1. Install dependencies:
```bash
npm install
```

### 2. Setup Supabase (Optional - Demo mode available)

Untuk menggunakan database dan authentication yang sebenarnya:

```bash
# Lihat panduan lengkap
cat SUPABASE_QUICKSTART.md

# Atau baca dokumentasi detail
cat SUPABASE_SETUP.md
```

Quick setup:
- Buat project di https://supabase.com
- Copy `.env.local.example` ke `.env.local`
- Isi dengan Supabase credentials
- Jalankan SQL schema dari `SUPABASE_SETUP.md`

### 3. Run the development server:
```bash
npm run dev
```

### 4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Mode
App bisa berjalan tanpa Supabase menggunakan demo accounts:
- demo@buddy.com / demo123
- alex@buddy.com / alex123
- sarah@buddy.com / sarah123

## Project Structure

```
app/
├── page.tsx              # Welcome screen
├── onboarding/           # Onboarding flow
├── login/                # Login page
├── signup/               # Sign up page
├── home/                 # Main feed
├── search/               # Search & explore
├── profile/              # User profile
├── chat/                 # Messaging
├── stories/[id]/         # Story viewer
├── notifications/        # Notifications
├── layout.tsx            # Root layout
└── globals.css           # Global styles
```

## Pages

- `/` - Welcome screen (auto-redirects to onboarding)
- `/onboarding` - 3-step onboarding
- `/login` - Login page
- `/signup` - Sign up page
- `/home` - Main feed with posts and stories
- `/search` - Search users and explore content
- `/profile` - User profile page
- `/chat` - Messaging interface
- `/stories/[id]` - Story viewer
- `/notifications` - Activity notifications

## Customization

Edit `tailwind.config.ts` to customize colors:
- `primary`: Main brand color
- `secondary`: Secondary accent
- `accent`: Highlight color

## Improvements Made:

### 1. File Organization
✅ Created `public/assets/designs/` folder for design mockups
✅ Added README in designs folder for documentation

### 2. Authentication System
✅ Created demo accounts with credentials:
   - demo@buddy.com / demo123
   - alex@buddy.com / alex123
   - sarah@buddy.com / sarah123
✅ Added login validation with localStorage
✅ Display demo accounts on login page

### 3. Enhanced Design - Homepage
✅ Gradient backgrounds (gray-50 to gray-100)
✅ Rounded cards with shadows (rounded-2xl)
✅ Verified badges for users
✅ Location tags on posts
✅ Comment counts
✅ Double-tap to like with heart animation
✅ Hover effects on all interactive elements
✅ Notification badges on header icons
✅ Enhanced bottom navigation with gradient center button
✅ Smooth animations on all elements

### 4. Enhanced Design - Search Page
✅ Trending topics with gradient icons
✅ Online status indicators
✅ Hover effects on explore grid
✅ Like counts on hover
✅ Gradient follow buttons
✅ Staggered animations

### 5. Enhanced Design - Profile Page
✅ Online status indicator
✅ Gradient profile ring
✅ Enhanced stats display
✅ Gradient edit button
✅ Post stats on hover
✅ Rounded grid items

### 6. New Create Post Page
✅ Upload interface with gradient icon
✅ Image preview
✅ Caption input with character count
✅ Gradient share button

## Next Steps:
Run `npm install` then `npm run dev` to see all improvements!

## 🚀 Supabase Integration

Project ini sudah terintegrasi dengan Supabase untuk database, authentication, dan storage.

### 📖 Dokumentasi Lengkap

**🎯 Mulai Di Sini:**
- **[SUPABASE_RINGKASAN.md](SUPABASE_RINGKASAN.md)** - Ringkasan lengkap dalam Bahasa Indonesia
- **[INSTALL_SUPABASE.md](INSTALL_SUPABASE.md)** - Setup dalam 5 menit

**📚 Dokumentasi Lainnya:**
- [SUPABASE_README.md](SUPABASE_README.md) - Overview & navigasi
- [SUPABASE_QUICKSTART.md](SUPABASE_QUICKSTART.md) - Quick start guide
- [SUPABASE_SETUP.md](SUPABASE_SETUP.md) - Setup lengkap & detail
- [SUPABASE_EXAMPLES.md](SUPABASE_EXAMPLES.md) - Contoh code praktis
- [SUPABASE_IMPLEMENTATION_CHECKLIST.md](SUPABASE_IMPLEMENTATION_CHECKLIST.md) - Checklist implementasi
- [SUPABASE_TROUBLESHOOTING.md](SUPABASE_TROUBLESHOOTING.md) - Solusi masalah umum

**Demo Mode:** App bisa berjalan tanpa Supabase menggunakan demo accounts untuk testing.
