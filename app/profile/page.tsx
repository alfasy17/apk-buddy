'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Grid, Bookmark, Heart, User, Home, Search, PlusSquare } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

const userPosts = [
  'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400',
  'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=400',
  'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=400',
  'https://images.unsplash.com/photo-1682687220923-c58b9a4592ae?w=400',
  'https://images.unsplash.com/photo-1682687220067-dced9a881b56?w=400',
  'https://images.unsplash.com/photo-1682687221080-5cb261c645cb?w=400',
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts')
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <header className="bg-white/80 border-b border-pink-100 px-4 py-3 shadow-lg backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold">username</h1>
          <div className="flex gap-4">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <PlusSquare className="w-6 h-6 cursor-pointer hover:text-primary transition" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Settings className="w-6 h-6 cursor-pointer hover:text-primary transition" />
            </motion.div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto bg-gradient-to-br from-white to-purple-50/30 rounded-3xl shadow-lg mx-4 mt-4 border border-purple-200/50">
        {/* Profile Info */}
        <div className="p-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 p-1 shadow-xl animate-pulse">
                <div className="w-full h-full rounded-full border-4 border-white overflow-hidden">
                  <Image
                    src="https://ui-avatars.com/api/?name=User&background=6C5CE7&color=fff&bold=true&size=96"
                    alt="Profile"
                    width={96}
                    height={96}
                  />
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full border-4 border-white shadow-lg"></div>
            </div>

            <div className="flex-1">
              <div className="flex gap-6 mb-4">
                <div className="text-center">
                  <p className="font-bold text-xl">{userPosts.length}</p>
                  <p className="text-gray-600 text-sm">Posts</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-xl">1.2K</p>
                  <p className="text-gray-600 text-sm">Followers</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-xl">856</p>
                  <p className="text-gray-600 text-sm">Following</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="font-semibold text-lg">Your Name</h2>
            <p className="text-gray-600">Digital Creator</p>
            <p className="mt-2">Living my best life 🌟<br/>📍 San Francisco</p>
          </div>

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(108, 92, 231, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push('/profile/edit')}
              className="flex-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white py-2.5 rounded-xl font-bold shadow-lg"
            >
              Edit Profile
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 bg-gradient-to-r from-blue-100 to-purple-100 py-2.5 rounded-xl font-bold hover:from-blue-200 hover:to-purple-200 transition text-purple-700"
            >
              Share Profile
            </motion.button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t flex">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 border-t-2 ${
              activeTab === 'posts' ? 'border-primary' : 'border-transparent'
            }`}
          >
            <Grid className={`w-5 h-5 ${activeTab === 'posts' ? 'text-primary' : 'text-gray-400'}`} />
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 border-t-2 ${
              activeTab === 'saved' ? 'border-primary' : 'border-transparent'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${activeTab === 'saved' ? 'text-primary' : 'text-gray-400'}`} />
          </button>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-3 gap-2 p-2">
          {userPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="aspect-square relative cursor-pointer rounded-xl overflow-hidden shadow-sm"
            >
              <Image
                src={post}
                alt={`Post ${index + 1}`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-2">
                <div className="text-white text-xs font-semibold">
                  ❤️ {Math.floor(Math.random() * 1000)} 💬 {Math.floor(Math.random() * 100)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-white/80 backdrop-blur-xl border-t border-pink-100/50 shadow-2xl" />
        
        <div className="relative max-w-2xl mx-auto px-6 py-4">
          <div className="flex justify-around items-center">
            <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className="flex flex-col items-center gap-1">
              <Link href="/home">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:from-purple-100 hover:to-pink-100">
                  <Home className="w-6 h-6 text-gray-600 hover:text-purple-600 transition-colors" />
                </div>
              </Link>
              <span className="text-xs font-semibold text-gray-600">Home</span>
            </motion.div>

            <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className="flex flex-col items-center gap-1">
              <Link href="/search">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:from-blue-100 hover:to-purple-100">
                  <Search className="w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors" />
                </div>
              </Link>
              <span className="text-xs font-semibold text-gray-600">Search</span>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1, y: -8 }} whileTap={{ scale: 0.95 }} className="relative -mt-8">
              <Link href="/create">
                <div className="absolute inset-0 bg-primary rounded-3xl blur-xl opacity-60 animate-pulse" />
                <div className="relative w-16 h-16 rounded-3xl bg-primary flex items-center justify-center shadow-2xl border-4 border-white">
                  <PlusSquare className="w-8 h-8 text-white" strokeWidth={2.5} />
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/40 to-transparent opacity-50" />
                </div>
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className="flex flex-col items-center gap-1">
              <Link href="/notifications" className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:from-pink-100 hover:to-red-100">
                  <Heart className="w-6 h-6 text-gray-600 hover:text-pink-600 transition-colors" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                  <span className="text-xs font-bold text-white">3</span>
                </div>
              </Link>
              <span className="text-xs font-semibold text-gray-600">Likes</span>
            </motion.div>

            <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className="flex flex-col items-center gap-1">
              <Link href="/profile" className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:from-primary/20 hover:to-primary/30">
                  <User className="w-6 h-6 text-primary" strokeWidth={2} />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                />
              </Link>
              <span className="text-xs font-bold text-primary">Profile</span>
            </motion.div>
          </div>
        </div>
      </nav>
    </div>
  )
}
