'use client'

import { motion } from 'framer-motion'
import { Home, Search, PlusSquare, Heart, User } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const notifications = [
  {
    id: 1,
    type: 'like',
    user: { name: 'Alex Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex' },
    message: 'liked your post',
    time: '2m ago',
    postImage: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=200'
  },
  {
    id: 2,
    type: 'follow',
    user: { name: 'Sarah Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
    message: 'started following you',
    time: '1h ago'
  },
  {
    id: 3,
    type: 'comment',
    user: { name: 'Mike Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
    message: 'commented: "Amazing shot!"',
    time: '3h ago',
    postImage: 'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=200'
  },
  {
    id: 4,
    type: 'like',
    user: { name: 'Emma Davis', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma' },
    message: 'liked your post',
    time: '5h ago',
    postImage: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=200'
  },
  {
    id: 5,
    type: 'follow',
    user: { name: 'John Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john' },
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
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="max-w-2xl mx-auto flex justify-around py-3">
          <Link href="/home">
            <Home className="w-6 h-6" />
          </Link>
          <Link href="/search">
            <Search className="w-6 h-6" />
          </Link>
          <Link href="/create">
            <PlusSquare className="w-6 h-6" />
          </Link>
          <Link href="/notifications">
            <Heart className="w-6 h-6 text-primary" />
          </Link>
          <Link href="/profile">
            <User className="w-6 h-6" />
          </Link>
        </div>
      </nav>
    </div>
  )
}
