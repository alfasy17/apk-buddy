'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Home, Search, PlusSquare, Heart, User, MessageCircle, Bookmark, Share2, MoreHorizontal } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const stories = [
  { 
    id: 1, 
    name: 'Your Story', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you', 
    isYou: true
  },
  { 
    id: 2, 
    name: 'John', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john'
  },
  { 
    id: 3, 
    name: 'Sarah', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah'
  },
  { 
    id: 4, 
    name: 'Mike', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike'
  },
  { 
    id: 5, 
    name: 'Emma', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma'
  },
]

const posts = [
  {
    id: 1,
    user: { name: 'Alex Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex', verified: true },
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800',
    likes: 1234,
    comments: 89,
    caption: 'Beautiful sunset today! 🌅 #nature #photography',
    time: '2 hours ago',
    location: 'Bali, Indonesia'
  },
  {
    id: 2,
    user: { name: 'Maria Garcia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria', verified: false },
    image: 'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=800',
    likes: 856,
    comments: 45,
    caption: 'Coffee and coding ☕️💻 Perfect morning vibes',
    time: '5 hours ago',
    location: 'San Francisco, CA'
  },
  {
    id: 3,
    user: { name: 'David Kim', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david', verified: true },
    image: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=800',
    likes: 2341,
    comments: 156,
    caption: 'Mountain adventures 🏔️ Living my best life!',
    time: '8 hours ago',
    location: 'Swiss Alps'
  },
  {
    id: 4,
    user: { name: 'Sophie Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sophie', verified: false },
    image: 'https://images.unsplash.com/photo-1682687220923-c58b9a4592ae?w=800',
    likes: 567,
    comments: 23,
    caption: 'City lights and late nights 🌃✨',
    time: '12 hours ago',
    location: 'Tokyo, Japan'
  },
]

export default function HomePage() {
  const [likedPosts, setLikedPosts] = useState<number[]>([])
  const [savedPosts, setSavedPosts] = useState<number[]>([])
  const [showComments, setShowComments] = useState<number | null>(null)

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => 
      prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]
    )
  }

  const toggleSave = (postId: number) => {
    setSavedPosts(prev => 
      prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pb-20">
      {/* Header */}
      <header className="bg-white/80 border-b border-purple-100 sticky top-0 z-10 px-4 py-3 shadow-lg backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Buddy
          </h1>
          <div className="flex gap-4">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Link href="/notifications">
                <div className="relative">
                  <Heart className="w-6 h-6 cursor-pointer hover:text-primary transition" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
                </div>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Link href="/chat">
                <div className="relative">
                  <MessageCircle className="w-6 h-6 cursor-pointer hover:text-primary transition" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-white text-xs flex items-center justify-center">5</span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Stories */}
      <div className="bg-gradient-to-r from-purple-100/50 via-pink-100/50 to-blue-100/50 border-b border-purple-100 py-4 px-4 shadow-sm backdrop-blur-sm">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Stories</h2>
            <Link href="/stories/1" className="text-primary text-sm font-bold hover:text-accent transition">Watch All →</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {stories.map((story) => (
              <Link key={story.id} href={story.isYou ? '/story/create' : `/stories/${story.id}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-1 cursor-pointer flex-shrink-0"
                >
                  <div className={`relative w-16 h-16 rounded-full p-0.5 ${story.isYou ? 'bg-gray-300' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'} shadow-lg`}>
                    <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white">
                      <Image src={story.avatar} alt={story.name} width={64} height={64} />
                    </div>
                    {story.isYou && (
                      <div className="absolute bottom-0 right-0 w-5 h-5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center border-2 border-white">
                        <span className="text-white text-xs font-bold">+</span>
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-gray-600 font-medium">{story.name}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="max-w-2xl mx-auto space-y-6 py-4">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-100/50 overflow-hidden"
          >
            {/* Post Header */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Image
                    src={post.user.avatar}
                    alt={post.user.name}
                    width={40}
                    height={40}
                    className="rounded-full ring-2 ring-gray-100"
                  />
                  {post.user.verified && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <p className="font-semibold text-sm">{post.user.name}</p>
                  </div>
                  {post.location && (
                    <p className="text-xs text-gray-500">📍 {post.location}</p>
                  )}
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 cursor-pointer hover:text-primary transition" />
            </div>

            {/* Post Image */}
            <motion.div 
              className="relative w-full aspect-square bg-gray-100"
              onDoubleClick={() => toggleLike(post.id)}
            >
              <Image
                src={post.image}
                alt="Post"
                fill
                className="object-cover"
              />
              {likedPosts.includes(post.id) && (
                <motion.div
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: [0, 1.2, 0], opacity: [1, 1, 0] }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <Heart className="w-24 h-24 fill-white text-white drop-shadow-lg" />
                </motion.div>
              )}
            </motion.div>

            {/* Post Actions */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 1.3 }}
                    onClick={() => toggleLike(post.id)}
                  >
                    <Heart
                      className={`w-7 h-7 transition-colors ${likedPosts.includes(post.id) ? 'fill-red-500 text-red-500' : 'hover:text-gray-500'}`}
                    />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowComments(showComments === post.id ? null : post.id)}
                  >
                    <MessageCircle className="w-7 h-7 hover:text-gray-500 transition-colors" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Share2 className="w-7 h-7 hover:text-gray-500 transition-colors" />
                  </motion.button>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 1.3 }}
                  onClick={() => toggleSave(post.id)}
                >
                  <Bookmark
                    className={`w-7 h-7 transition-colors ${savedPosts.includes(post.id) ? 'fill-black' : 'hover:text-gray-500'}`}
                  />
                </motion.button>
              </div>

              <p className="font-bold text-sm mb-2">
                {(post.likes + (likedPosts.includes(post.id) ? 1 : 0)).toLocaleString()} likes
              </p>
              <div className="text-sm mb-2">
                <span className="font-semibold mr-2">{post.user.name}</span>
                <span className="text-gray-700">{post.caption}</span>
              </div>
              
              {post.comments > 0 && (
                <button 
                  onClick={() => setShowComments(showComments === post.id ? null : post.id)}
                  className="text-sm text-gray-500 mb-2 hover:text-gray-700"
                >
                  View all {post.comments} comments
                </button>
              )}
              
              <p className="text-xs text-gray-400 uppercase">{post.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 border-t border-purple-100 shadow-2xl backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex justify-around py-3">
          <motion.div whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}>
            <Link href="/home">
              <div className="flex flex-col items-center gap-1">
                <Home className="w-7 h-7 text-purple-600 drop-shadow-md" />
                <span className="text-xs font-bold text-purple-600">Home</span>
              </div>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}>
            <Link href="/search">
              <div className="flex flex-col items-center gap-1">
                <Search className="w-7 h-7 hover:text-blue-600 transition" />
                <span className="text-xs font-semibold text-gray-600">Search</span>
              </div>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.15, y: -5 }} whileTap={{ scale: 0.9 }}>
            <Link href="/create">
              <div className="w-14 h-14 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl -mt-6 border-4 border-white">
                <PlusSquare className="w-7 h-7 text-white" />
              </div>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}>
            <Link href="/notifications">
              <div className="flex flex-col items-center gap-1">
                <Heart className="w-7 h-7 hover:text-pink-600 transition" />
                <span className="text-xs font-semibold text-gray-600">Likes</span>
              </div>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}>
            <Link href="/profile">
              <div className="flex flex-col items-center gap-1">
                <User className="w-7 h-7 hover:text-purple-600 transition" />
                <span className="text-xs font-semibold text-gray-600">Profile</span>
              </div>
            </Link>
          </motion.div>
        </div>
      </nav>
    </div>
  )
}
