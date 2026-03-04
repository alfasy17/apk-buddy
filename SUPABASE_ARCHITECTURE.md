# 🏗️ Supabase Architecture - Buddy App

Diagram dan penjelasan arsitektur integrasi Supabase.

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      BUDDY APP (Next.js)                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Pages/UI    │  │  Components  │  │   Hooks      │      │
│  │              │  │              │  │              │      │
│  │ - Login      │  │ - PostCard   │  │ - useAuth    │      │
│  │ - Home       │  │ - StoryRing  │  │ - usePosts   │      │
│  │ - Profile    │  │ - ChatBubble │  │ - useChat    │      │
│  │ - Chat       │  │ - UserCard   │  │              │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                 │                 │               │
│         └─────────────────┼─────────────────┘               │
│                           │                                 │
│  ┌────────────────────────▼──────────────────────────────┐  │
│  │              LIB LAYER (Business Logic)              │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │                                                       │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │  │
│  │  │   auth.ts    │  │  supabase-   │  │ supabase.ts│ │  │
│  │  │              │  │  helpers.ts  │  │            │ │  │
│  │  │ - login()    │  │              │  │ - client   │ │  │
│  │  │ - signUp()   │  │ - getPosts() │  │ - types    │ │  │
│  │  │ - logout()   │  │ - likePost() │  │            │ │  │
│  │  │ - getUser()  │  │ - sendMsg()  │  │            │ │  │
│  │  └──────┬───────┘  └──────┬───────┘  └─────┬──────┘ │  │
│  │         │                 │                │        │  │
│  │         └─────────────────┼────────────────┘        │  │
│  └───────────────────────────┼─────────────────────────┘  │
│                               │                            │
└───────────────────────────────┼────────────────────────────┘
                                │
                    ┌───────────▼───────────┐
                    │   SUPABASE CLOUD      │
                    ├───────────────────────┤
                    │                       │
    ┌───────────────┼───────────────────────┼───────────────┐
    │               │                       │               │
┌───▼────┐  ┌──────▼──────┐  ┌────────▼────────┐  ┌──────▼──────┐
│  Auth  │  │  Database   │  │    Storage      │  │  Realtime   │
│        │  │             │  │                 │  │             │
│ - JWT  │  │ - users     │  │ - avatars/      │  │ - messages  │
│ - RLS  │  │ - posts     │  │ - posts/        │  │ - posts     │
│        │  │ - stories   │  │ - stories/      │  │ - likes     │
│        │  │ - messages  │  │                 │  │             │
│        │  │ - likes     │  │ Public CDN      │  │ WebSocket   │
│        │  │ - comments  │  │                 │  │             │
│        │  │ - follows   │  │                 │  │             │
└────────┘  └─────────────┘  └─────────────────┘  └─────────────┘
```

## 🔄 Data Flow

### 1. Authentication Flow

```
User Action (Login)
    │
    ▼
┌─────────────────────┐
│  app/login/page.tsx │
└──────────┬──────────┘
           │
           ▼
    ┌──────────────┐
    │  lib/auth.ts │
    │  login()     │
    └──────┬───────┘
           │
           ▼
    ┌──────────────────┐
    │ lib/supabase.ts  │
    │ supabase.auth    │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────┐
    │ SUPABASE AUTH    │
    │ - Verify creds   │
    │ - Generate JWT   │
    │ - Create session │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────┐
    │ Return user data │
    │ + session token  │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────┐
    │ Redirect to /home│
    └──────────────────┘
```

### 2. Create Post Flow

```
User uploads image + caption
    │
    ▼
┌─────────────────────┐
│ app/create/page.tsx │
└──────────┬──────────┘
           │
           ▼
    ┌──────────────────────┐
    │ lib/supabase-helpers │
    │ uploadPostImage()    │
    └──────┬───────────────┘
           │
           ▼
    ┌──────────────────┐
    │ SUPABASE STORAGE │
    │ - Upload to      │
    │   posts/ bucket  │
    │ - Return URL     │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────────┐
    │ lib/supabase-helpers │
    │ createPost()         │
    └──────┬───────────────┘
           │
           ▼
    ┌──────────────────┐
    │ SUPABASE DB      │
    │ - Insert to      │
    │   posts table    │
    │ - Return post    │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────┐
    │ Redirect to /home│
    │ Show new post    │
    └──────────────────┘
```

### 3. Real-time Chat Flow

```
User sends message
    │
    ▼
┌─────────────────────┐
│  app/chat/page.tsx  │
└──────────┬──────────┘
           │
           ▼
    ┌──────────────────────┐
    │ lib/supabase-helpers │
    │ sendMessage()        │
    └──────┬───────────────┘
           │
           ▼
    ┌──────────────────┐
    │ SUPABASE DB      │
    │ - Insert message │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────┐
    │ SUPABASE REALTIME│
    │ - Broadcast      │
    │   to subscribers │
    └──────┬───────────┘
           │
           ▼
    ┌──────────────────────┐
    │ subscribeToMessages()│
    │ - Receive via        │
    │   WebSocket          │
    └──────┬───────────────┘
           │
           ▼
    ┌──────────────────┐
    │ Update UI        │
    │ Show new message │
    └──────────────────┘
```

## 🗄️ Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│                      DATABASE TABLES                         │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│    users     │         │    posts     │         │   stories    │
├──────────────┤         ├──────────────┤         ├──────────────┤
│ id (PK)      │◄────┐   │ id (PK)      │         │ id (PK)      │
│ email        │     │   │ user_id (FK) │─────┐   │ user_id (FK) │───┐
│ name         │     │   │ caption      │     │   │ image_url    │   │
│ username     │     │   │ image_url    │     │   │ created_at   │   │
│ bio          │     │   │ likes_count  │     │   │ expires_at   │   │
│ avatar_url   │     │   │ comments_cnt │     │   └──────────────┘   │
│ created_at   │     │   │ created_at   │     │                      │
│ updated_at   │     │   └──────────────┘     │                      │
└──────────────┘     │                        │                      │
                     │   ┌──────────────┐     │   ┌──────────────┐   │
                     │   │    likes     │     │   │   comments   │   │
                     │   ├──────────────┤     │   ├──────────────┤   │
                     │   │ id (PK)      │     │   │ id (PK)      │   │
                     └───│ user_id (FK) │     └───│ user_id (FK) │   │
                         │ post_id (FK) │─────────│ post_id (FK) │   │
                         │ created_at   │         │ content      │   │
                         └──────────────┘         │ created_at   │   │
                                                  └──────────────┘   │
┌──────────────┐                                                     │
│   follows    │         ┌──────────────┐                            │
├──────────────┤         │   messages   │                            │
│ id (PK)      │         ├──────────────┤                            │
│ follower_id  │─────┐   │ id (PK)      │                            │
│ following_id │─────┼───│ sender_id    │────────────────────────────┘
│ created_at   │     └───│ receiver_id  │
└──────────────┘         │ content      │
                         │ read         │
                         │ created_at   │
                         └──────────────┘
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                           │
└─────────────────────────────────────────────────────────────┘

1. CLIENT SIDE
   ┌──────────────────────────────────────┐
   │ - Environment variables (.env.local) │
   │ - HTTPS only                         │
   │ - Input validation                   │
   └──────────────┬───────────────────────┘
                  │
2. AUTHENTICATION
   ┌──────────────▼───────────────────────┐
   │ - JWT tokens                         │
   │ - Session management                 │
   │ - Secure cookies                     │
   └──────────────┬───────────────────────┘
                  │
3. ROW LEVEL SECURITY (RLS)
   ┌──────────────▼───────────────────────┐
   │ - User can only see own data         │
   │ - User can only edit own data        │
   │ - Public data accessible to all      │
   └──────────────┬───────────────────────┘
                  │
4. DATABASE
   ┌──────────────▼───────────────────────┐
   │ - Foreign key constraints            │
   │ - Unique constraints                 │
   │ - NOT NULL constraints               │
   └──────────────┬───────────────────────┘
                  │
5. STORAGE
   ┌──────────────▼───────────────────────┐
   │ - Bucket policies                    │
   │ - File type validation               │
   │ - Size limits                        │
   └──────────────────────────────────────┘
```

## 📦 File Organization

```
buddy-app/
│
├── app/                          # Next.js App Router
│   ├── login/page.tsx           # Uses: lib/auth.ts
│   ├── signup/page.tsx          # Uses: lib/auth.ts
│   ├── home/page.tsx            # Uses: lib/supabase-helpers.ts
│   ├── profile/page.tsx         # Uses: lib/supabase-helpers.ts
│   ├── chat/page.tsx            # Uses: lib/supabase-helpers.ts
│   └── create/page.tsx          # Uses: lib/supabase-helpers.ts
│
├── lib/                          # Business Logic Layer
│   ├── supabase.ts              # Supabase client & types
│   ├── auth.ts                  # Authentication functions
│   └── supabase-helpers.ts      # CRUD operations
│
├── .env.local                    # Credentials (gitignored)
├── .env.local.example           # Template
│
└── supabase-schema.sql          # Database schema
```

## 🔄 State Management

```
┌─────────────────────────────────────────────────────────────┐
│                    STATE FLOW                                │
└─────────────────────────────────────────────────────────────┘

1. INITIAL LOAD
   ┌──────────────────┐
   │ Page Component   │
   │ useEffect()      │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Call Supabase    │
   │ Helper Function  │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Fetch from DB    │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Update State     │
   │ useState()       │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Render UI        │
   └──────────────────┘

2. USER ACTION
   ┌──────────────────┐
   │ User clicks      │
   │ (like, follow)   │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Optimistic Update│
   │ (Update UI first)│
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Call Supabase    │
   │ Helper Function  │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Update DB        │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Confirm or       │
   │ Revert on Error  │
   └──────────────────┘

3. REAL-TIME UPDATE
   ┌──────────────────┐
   │ Subscribe on     │
   │ Component Mount  │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Listen via       │
   │ WebSocket        │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Receive Update   │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Update State     │
   └────────┬─────────┘
            │
            ▼
   ┌──────────────────┐
   │ Re-render UI     │
   └──────────────────┘
```

## 🚀 Performance Optimization

```
┌─────────────────────────────────────────────────────────────┐
│                  OPTIMIZATION STRATEGIES                     │
└─────────────────────────────────────────────────────────────┘

1. DATABASE
   ┌──────────────────────────────────────┐
   │ ✓ Indexes on frequently queried cols│
   │ ✓ Pagination (limit + offset)       │
   │ ✓ Select specific columns only      │
   │ ✓ Foreign key relationships          │
   └──────────────────────────────────────┘

2. IMAGES
   ┌──────────────────────────────────────┐
   │ ✓ Compress before upload             │
   │ ✓ CDN delivery (Supabase Storage)   │
   │ ✓ Lazy loading                       │
   │ ✓ Next/Image optimization            │
   └──────────────────────────────────────┘

3. CACHING
   ┌──────────────────────────────────────┐
   │ ✓ React state for current data      │
   │ ✓ localStorage for user session     │
   │ ✓ SWR/React Query (optional)        │
   └──────────────────────────────────────┘

4. REAL-TIME
   ┌──────────────────────────────────────┐
   │ ✓ Subscribe only when needed         │
   │ ✓ Cleanup subscriptions on unmount  │
   │ ✓ Filter events at database level   │
   └──────────────────────────────────────┘

5. CODE SPLITTING
   ┌──────────────────────────────────────┐
   │ ✓ Next.js automatic code splitting  │
   │ ✓ Dynamic imports for heavy comps   │
   │ ✓ Lazy load routes                  │
   └──────────────────────────────────────┘
```

## 🎯 API Endpoints (Supabase)

```
Authentication:
POST   /auth/v1/signup          - Sign up new user
POST   /auth/v1/token           - Login (get JWT)
POST   /auth/v1/logout          - Logout
GET    /auth/v1/user            - Get current user

Database (REST API):
GET    /rest/v1/posts           - Get posts
POST   /rest/v1/posts           - Create post
PATCH  /rest/v1/posts?id=eq.X   - Update post
DELETE /rest/v1/posts?id=eq.X   - Delete post

GET    /rest/v1/users           - Get users
GET    /rest/v1/messages        - Get messages
POST   /rest/v1/messages        - Send message

Storage:
POST   /storage/v1/object/posts/...     - Upload image
GET    /storage/v1/object/public/...    - Get image
DELETE /storage/v1/object/posts/...     - Delete image

Realtime (WebSocket):
WS     /realtime/v1/websocket   - Real-time subscriptions
```

## 📊 Data Models

### User Model
```typescript
{
  id: UUID,
  email: string,
  name: string,
  username: string,
  bio?: string,
  avatar_url?: string,
  created_at: timestamp,
  updated_at: timestamp
}
```

### Post Model
```typescript
{
  id: UUID,
  user_id: UUID,
  caption: string,
  image_url: string,
  likes_count: number,
  comments_count: number,
  created_at: timestamp
}
```

### Message Model
```typescript
{
  id: UUID,
  sender_id: UUID,
  receiver_id: UUID,
  content: string,
  read: boolean,
  created_at: timestamp
}
```

## 🔄 Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRODUCTION SETUP                          │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌──────────────────┐
│   Vercel/Netlify │         │  Supabase Cloud  │
│                  │         │                  │
│ - Next.js App    │◄───────►│ - Database       │
│ - Static Assets  │  HTTPS  │ - Auth           │
│ - API Routes     │         │ - Storage        │
│ - Edge Functions │         │ - Realtime       │
└──────────────────┘         └──────────────────┘
         │                            │
         │                            │
         ▼                            ▼
┌──────────────────┐         ┌──────────────────┐
│   CDN (Vercel)   │         │  CDN (Supabase)  │
│                  │         │                  │
│ - HTML/CSS/JS    │         │ - Images         │
│ - Cached Pages   │         │ - User Uploads   │
└──────────────────┘         └──────────────────┘
```

## 📚 Resources

- **Supabase Docs:** https://supabase.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Architecture Guide:** https://supabase.com/docs/guides/getting-started/architecture

---

**Diagram ini menjelaskan bagaimana semua komponen bekerja bersama dalam Buddy App dengan Supabase.**

Untuk implementasi detail, lihat [SUPABASE_EXAMPLES.md](SUPABASE_EXAMPLES.md)
