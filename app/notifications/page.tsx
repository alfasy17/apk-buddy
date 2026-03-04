'use client'

import { motion } from 'framer-motion'
import { Home, Search, PlusSquare, Heart, User } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const notifications = [
  {
    id: 1,
    type: 'like',
    user: { name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?img=11' },
    message: 'liked your post',
    time: '2m ago',
    postImage: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=200'
  },
  {
    id: 2,
    type: 'follow',
    user: { name: 'Sarah Wilson', avatar: 'https://i.pravatar.cc/150?img=5' },
    message: 'started following you',
    time: '1h ago'
  },
  {
    id: 3,
    type: 'comment',
    user: { name: 'Mike Chen', avatar: 'https://i.pravatar.cc/150?img=13' },
    message: 'commented: "Amazing shot!"',
    time: '3h ago',
    postImage: 'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=200'
  },
  {
    id: 4,
    type: 'like',
    user: { name: 'Emma Davis', avatar: 'https://i.pravatar.cc/150?img=9' },
    message: 'liked your post',
    time: '5h ago',
    postImage: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=200'
  },
  {
    id: 5,
    type: 'follow',
    user: { name: 'John Smith', avatar: 'https://i.pravatar.cc/150?img=12' },
    message: 'started following you',
    time: '1d ago'
  },
]

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-purple-50 pb-20">
      {/* Header */}
      <header className="bg-white/80 border-b border-pink-100 px-4 py-3 sticky top-0 z-10 shadow-lg backdrop-blur-md">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-purple-500">Notifications</h1>
        </div>
      </header>

      {/* Notifications List */}
      <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg mx-4 mt-4 border border-pink-200/50">
        <div className="p-4">
          <h2 className="font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">Today</h2>
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: 5, backgroundColor: 'rgba(253, 121, 168, 0.1)' }}
              className="flex items-center gap-3 py-3 px-2 rounded-xl transition-all cursor-pointer"
            >
              <Image
                src={notification.user.avatar}
                alt={notification.user.name}
                width={44}
                height={44}
                className="rounded-full"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-semibold">{notification.user.name}</span>{' '}
                  <span className="text-gray-600">{notification.message}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
              {notification.postImage && (
                <Image
                  src={notification.postImage}
                  alt="Post"
                  width={44}
                  height={44}
                  className="rounded"
                />
              )}
              {notification.type === 'follow' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-1.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl text-sm font-bold shadow-md"
                >
                  Follow
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>

        <div className="p-4 border-t">
          <h2 className="font-semibold mb-3">This Week</h2>
          <p className="text-gray-500 text-sm">No new notifications</p>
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
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-red-100 flex items-center justify-center transition-all duration-300 hover:shadow-lg">
                  <Heart className="w-6 h-6 text-pink-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                  <span className="text-xs font-bold text-white">3</span>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-pink-600 rounded-full"
                />
              </Link>
              <span className="text-xs font-bold text-pink-600">Likes</span>
            </motion.div>

            <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className="flex flex-col items-center gap-1">
              <Link href="/profile">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:from-primary/20 hover:to-primary/30">
                  <User className="w-6 h-6 text-primary" strokeWidth={2} />
                </div>
              </Link>
              <span className="text-xs font-semibold text-gray-600">Profile</span>
            </motion.div>
          </div>
        </div>
      </nav>
    </div>
  )
}
