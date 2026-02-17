'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search as SearchIcon, Home, PlusSquare, Heart, User, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const trendingTopics = [
  { tag: 'photography', posts: '1.2M' },
  { tag: 'travel', posts: '856K' },
  { tag: 'food', posts: '2.1M' },
  { tag: 'fitness', posts: '945K' },
  { tag: 'technology', posts: '1.5M' },
]

const suggestedUsers = [
  { name: 'Alex Johnson', username: 'alexj', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex1', followers: '12.5K' },
  { name: 'Sarah Wilson', username: 'sarahw', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah1', followers: '8.2K' },
  { name: 'Mike Chen', username: 'mikechen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike1', followers: '15.8K' },
  { name: 'Emma Davis', username: 'emmad', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma1', followers: '22.1K' },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [following, setFollowing] = useState<string[]>([])

  const toggleFollow = (username: string) => {
    setFollowing(prev =>
      prev.includes(username) ? prev.filter(u => u !== username) : [...prev, username]
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-20">
      {/* Header with Search */}
      <header className="bg-white/80 border-b border-blue-100 sticky top-0 z-10 px-4 py-3 shadow-lg backdrop-blur-md">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users, tags, or posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gradient-to-r from-purple-100/50 to-blue-100/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all border border-purple-200/50"
            />
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto">
        {/* Trending Topics */}
        <div className="bg-white mt-4 p-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-lg">Trending Now</h2>
          </div>
          <div className="space-y-3">
            {trendingTopics.map((topic) => (
              <motion.div
                key={topic.tag}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between cursor-pointer"
              >
                <div>
                  <p className="font-semibold">#{topic.tag}</p>
                  <p className="text-sm text-gray-500">{topic.posts} posts</p>
                </div>
                <TrendingUp className="w-4 h-4 text-gray-400" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Suggested Users */}
        <div className="bg-white mt-4 p-4">
          <h2 className="font-bold text-lg mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Suggested For You</h2>
          <div className="space-y-4">
            {suggestedUsers.map((user, index) => (
              <motion.div
                key={user.username}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/70 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={48}
                      height={48}
                      className="rounded-full ring-2 ring-blue-200"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-br from-green-400 to-green-600 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <p className="font-bold">{user.name}</p>
                    <p className="text-sm text-gray-600">@{user.username}</p>
                    <p className="text-xs text-gray-500">{user.followers} followers</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleFollow(user.username)}
                  className={`px-6 py-2 rounded-xl font-bold transition shadow-md ${
                    following.includes(user.username)
                      ? 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700'
                      : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  }`}
                >
                  {following.includes(user.username) ? 'Following' : 'Follow'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Explore Grid */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 mt-4 p-6 rounded-3xl shadow-lg mx-4 mb-4 border border-green-200/50">
          <h2 className="font-bold text-lg mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Explore</h2>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="aspect-square relative cursor-pointer rounded-xl overflow-hidden shadow-sm"
              >
                <Image
                  src={`https://images.unsplash.com/photo-${1682687220000 + i * 100}-${Math.random().toString(36).substring(7)}?w=400`}
                  alt={`Explore ${i + 1}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-2">
                  <div className="text-white text-xs font-semibold">
                    ❤️ {Math.floor(Math.random() * 1000)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="max-w-2xl mx-auto flex justify-around py-3">
          <Link href="/home">
            <Home className="w-6 h-6" />
          </Link>
          <Link href="/search">
            <SearchIcon className="w-6 h-6 text-primary" />
          </Link>
          <Link href="/create">
            <PlusSquare className="w-6 h-6" />
          </Link>
          <Link href="/notifications">
            <Heart className="w-6 h-6" />
          </Link>
          <Link href="/profile">
            <User className="w-6 h-6" />
          </Link>
        </div>
      </nav>
    </div>
  )
}
