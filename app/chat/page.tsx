'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Home, PlusSquare, Heart, User, MoreVertical, Phone, Video } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const chats = [
  { id: 1, name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?img=11', lastMessage: 'Hey! How are you?', time: '2m', unread: 2, online: true },
  { id: 2, name: 'Sarah Wilson', avatar: 'https://i.pravatar.cc/150?img=5', lastMessage: 'See you tomorrow!', time: '1h', unread: 0, online: true },
  { id: 3, name: 'Mike Chen', avatar: 'https://i.pravatar.cc/150?img=13', lastMessage: 'Thanks for the help', time: '3h', unread: 0, online: false },
  { id: 4, name: 'Emma Davis', avatar: 'https://i.pravatar.cc/150?img=9', lastMessage: 'That sounds great!', time: '5h', unread: 1, online: true },
  { id: 5, name: 'John Smith', avatar: 'https://i.pravatar.cc/150?img=12', lastMessage: 'Let me know when you\'re free', time: '1d', unread: 0, online: false },
]

export default function ChatPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedChat, setSelectedChat] = useState<number | null>(null)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hey! How are you?', sender: 'other', time: '10:30 AM' },
    { id: 2, text: 'I\'m good! How about you?', sender: 'me', time: '10:32 AM' },
    { id: 3, text: 'Doing great! Want to grab coffee later?', sender: 'other', time: '10:33 AM' },
    { id: 4, text: 'Sure! What time works for you?', sender: 'me', time: '10:35 AM' },
  ])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        text: message,
        sender: 'me',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
      setMessage('')
    }
  }

  if (selectedChat) {
    const chat = chats.find(c => c.id === selectedChat)
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Chat Header */}
        <header className="bg-white border-b px-4 py-3">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setSelectedChat(null)} className="text-primary">
                ←
              </button>
              <div className="relative">
                <Image
                  src={chat?.avatar || ''}
                  alt={chat?.name || ''}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                {chat?.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                )}
              </div>
              <div>
                <p className="font-semibold">{chat?.name}</p>
                <p className="text-xs text-gray-500">{chat?.online ? 'Active now' : 'Offline'}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="w-5 h-5 cursor-pointer" />
              <Video className="w-5 h-5 cursor-pointer" />
              <MoreVertical className="w-5 h-5 cursor-pointer" />
            </div>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 max-w-2xl mx-auto w-full">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex mb-4 ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs ${msg.sender === 'me' ? 'order-2' : 'order-1'}`}>
                <div className={`px-4 py-2 rounded-2xl ${
                  msg.sender === 'me'
                    ? 'bg-primary text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-900 rounded-bl-none'
                }`}>
                  <p>{msg.text}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1 px-2">{msg.time}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t p-4">
          <form onSubmit={handleSendMessage} className="max-w-2xl mx-auto flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-6 py-2 bg-primary text-white rounded-full font-semibold"
            >
              Send
            </motion.button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-primary mb-3">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </header>

      {/* Chat List */}
      <div className="max-w-2xl mx-auto bg-white">
        {chats.map((chat) => (
          <motion.div
            key={chat.id}
            whileHover={{ backgroundColor: '#f9fafb' }}
            onClick={() => setSelectedChat(chat.id)}
            className="flex items-center gap-3 p-4 border-b cursor-pointer"
          >
            <div className="relative">
              <Image
                src={chat.avatar}
                alt={chat.name}
                width={56}
                height={56}
                className="rounded-full"
              />
              {chat.online && (
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold truncate">{chat.name}</p>
                <span className="text-xs text-gray-500">{chat.time}</span>
              </div>
              <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
            </div>
            {chat.unread > 0 && (
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
                {chat.unread}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-white/80 backdrop-blur-xl border-t border-purple-100/50 shadow-2xl" />
        
        <div className="relative max-w-2xl mx-auto flex justify-around items-end py-4 px-6">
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
            <Link href="/notifications">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:from-pink-100 hover:to-red-100">
                <Heart className="w-6 h-6 text-gray-600 hover:text-pink-600 transition-colors" />
              </div>
            </Link>
            <span className="text-xs font-semibold text-gray-600">Likes</span>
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
      </nav>
    </div>
  )
}
