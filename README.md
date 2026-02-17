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

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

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
