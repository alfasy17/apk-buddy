# Contoh Implementasi Supabase

Contoh-contoh praktis menggunakan Supabase di berbagai komponen.

## 1. Login Page dengan Supabase

```typescript
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { login } from '@/lib/auth'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = await login(email, password)
    
    if (result.success) {
      router.push('/home')
    } else {
      setError(result.error || 'Login gagal')
    }
    
    setLoading(false)
  }

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      {error && <p className="text-red-500">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? 'Loading...' : 'Login'}
      </button>
    </form>
  )
}
```

## 2. Home Feed dengan Posts dari Supabase

```typescript
'use client'
import { useState, useEffect } from 'react'
import { getPosts, likePost, unlikePost } from '@/lib/supabase-helpers'
import { getCurrentUser } from '@/lib/auth'

export default function HomePage() {
  const [posts, setPosts] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const currentUser = await getCurrentUser()
      setUser(currentUser)
      
      const postsData = await getPosts(20)
      setPosts(postsData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async (postId: string, isLiked: boolean) => {
    if (!user) return

    try {
      if (isLiked) {
        await unlikePost(user.id, postId)
      } else {
        await likePost(user.id, postId)
      }
      // Refresh posts
      loadData()
    } catch (error) {
      console.error('Error liking post:', error)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <img src={post.image_url} alt={post.caption} />
          <p>{post.caption}</p>
          <button onClick={() => handleLike(post.id, false)}>
            ❤️ {post.likes_count}
          </button>
        </div>
      ))}
    </div>
  )
}
```

## 3. Create Post dengan Upload Image

```typescript
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createPost, uploadPostImage } from '@/lib/supabase-helpers'
import { getCurrentUser } from '@/lib/auth'

export default function CreatePostPage() {
  const [caption, setCaption] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!image) return

    setLoading(true)

    try {
      const user = await getCurrentUser()
      if (!user) throw new Error('Not authenticated')

      // Upload image
      const imageUrl = await uploadPostImage(user.id, image)

      // Create post
      await createPost(user.id, caption, imageUrl)

      router.push('/home')
    } catch (error) {
      console.error('Error creating post:', error)
      alert('Gagal membuat post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        required
      />
      {preview && <img src={preview} alt="Preview" />}
      <textarea
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Write a caption..."
      />
      <button type="submit" disabled={loading || !image}>
        {loading ? 'Posting...' : 'Share'}
      </button>
    </form>
  )
}
```

## 4. Real-time Chat dengan Supabase

```typescript
'use client'
import { useState, useEffect } from 'react'
import { getMessages, sendMessage, subscribeToMessages } from '@/lib/supabase-helpers'
import { getCurrentUser } from '@/lib/auth'

export default function ChatPage({ receiverId }: { receiverId: string }) {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [user, setUser] = useState(null)

  useEffect(() => {
    loadChat()
  }, [])

  const loadChat = async () => {
    const currentUser = await getCurrentUser()
    setUser(currentUser)

    if (currentUser) {
      // Load existing messages
      const msgs = await getMessages(currentUser.id, receiverId)
      setMessages(msgs)

      // Subscribe to new messages
      const subscription = subscribeToMessages(currentUser.id, (payload) => {
        setMessages((prev) => [...prev, payload.new])
      })

      return () => {
        subscription.unsubscribe()
      }
    }
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !user) return

    try {
      await sendMessage(user.id, receiverId, newMessage)
      setNewMessage('')
      // Message akan muncul via subscription
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  return (
    <div>
      <div className="messages">
        {messages.map((msg) => (
          <div key={msg.id} className={msg.sender_id === user?.id ? 'sent' : 'received'}>
            {msg.content}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend}>
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}
```

## 5. Profile dengan Follow/Unfollow

```typescript
'use client'
import { useState, useEffect } from 'react'
import { followUser, unfollowUser, checkIfFollowing, getUserPosts } from '@/lib/supabase-helpers'
import { getCurrentUser } from '@/lib/auth'

export default function ProfilePage({ userId }: { userId: string }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfile()
  }, [userId])

  const loadProfile = async () => {
    try {
      const user = await getCurrentUser()
      setCurrentUser(user)

      if (user) {
        const following = await checkIfFollowing(user.id, userId)
        setIsFollowing(following)
      }

      const userPosts = await getUserPosts(userId)
      setPosts(userPosts)
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFollowToggle = async () => {
    if (!currentUser) return

    try {
      if (isFollowing) {
        await unfollowUser(currentUser.id, userId)
      } else {
        await followUser(currentUser.id, userId)
      }
      setIsFollowing(!isFollowing)
    } catch (error) {
      console.error('Error toggling follow:', error)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <button onClick={handleFollowToggle}>
        {isFollowing ? 'Unfollow' : 'Follow'}
      </button>
      <div className="posts-grid">
        {posts.map((post) => (
          <img key={post.id} src={post.image_url} alt={post.caption} />
        ))}
      </div>
    </div>
  )
}
```

## 6. Search Users

```typescript
'use client'
import { useState } from 'react'
import { searchUsers } from '@/lib/supabase-helpers'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery)
    
    if (searchQuery.length < 2) {
      setResults([])
      return
    }

    setLoading(true)
    try {
      const users = await searchUsers(searchQuery)
      setResults(users)
    } catch (error) {
      console.error('Error searching:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search users..."
      />
      {loading && <div>Searching...</div>}
      <div>
        {results.map((user) => (
          <div key={user.id}>
            <img src={user.avatar_url} alt={user.name} />
            <div>
              <h3>{user.name}</h3>
              <p>@{user.username}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

## 7. Protected Route (Middleware)

```typescript
// middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Protected routes
  const protectedPaths = ['/home', '/profile', '/chat', '/create']
  const isProtectedPath = protectedPaths.some(path => 
    req.nextUrl.pathname.startsWith(path)
  )

  if (isProtectedPath && !session) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Redirect to home if already logged in
  const authPaths = ['/login', '/signup']
  const isAuthPath = authPaths.some(path => 
    req.nextUrl.pathname.startsWith(path)
  )

  if (isAuthPath && session) {
    return NextResponse.redirect(new URL('/home', req.url))
  }

  return res
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
```

## Tips & Best Practices

### 1. Error Handling
```typescript
try {
  const result = await someSupabaseFunction()
  // Handle success
} catch (error) {
  if (error.code === 'PGRST116') {
    // No rows returned
  } else if (error.code === '23505') {
    // Unique constraint violation
  } else {
    // Other errors
    console.error('Error:', error.message)
  }
}
```

### 2. Loading States
```typescript
const [loading, setLoading] = useState(false)

const handleAction = async () => {
  setLoading(true)
  try {
    await someAction()
  } finally {
    setLoading(false)
  }
}
```

### 3. Optimistic Updates
```typescript
const handleLike = async (postId: string) => {
  // Update UI immediately
  setPosts(posts.map(p => 
    p.id === postId 
      ? { ...p, likes_count: p.likes_count + 1 }
      : p
  ))

  try {
    await likePost(userId, postId)
  } catch (error) {
    // Revert on error
    setPosts(posts.map(p => 
      p.id === postId 
        ? { ...p, likes_count: p.likes_count - 1 }
        : p
    ))
  }
}
```

### 4. Cleanup Subscriptions
```typescript
useEffect(() => {
  const subscription = subscribeToMessages(userId, handleNewMessage)

  return () => {
    subscription.unsubscribe()
  }
}, [userId])
```

## Resources

- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)
- [Next.js + Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
