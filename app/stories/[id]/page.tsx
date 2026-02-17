'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Send, MoreHorizontal } from 'lucide-react'
import Image from 'next/image'

const storiesData = [
  {
    id: 1,
    user: { name: 'John', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john' },
    stories: [
      { 
        image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800', 
        timestamp: '2h ago',
        text: 'Beautiful sunset! 🌅',
        textColor: '#FFFFFF'
      },
      { 
        image: 'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=800', 
        timestamp: '1h ago',
        text: 'Coffee time ☕',
        textColor: '#FFFFFF'
      },
    ]
  },
  {
    id: 2,
    user: { name: 'Sarah', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
    stories: [
      { 
        image: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=800', 
        timestamp: '3h ago',
        text: 'Mountain vibes 🏔️',
        textColor: '#FFFFFF'
      },
    ]
  },
]

export default function StoryPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [currentStory, setCurrentStory] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [message, setMessage] = useState('')

  // Get story data based on ID, default to first story if not found
  const storyIndex = parseInt(params.id) - 1
  const storyData = storiesData[storyIndex] || storiesData[0]
  const currentStoryItem = storyData.stories[currentStory]

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentStory < storyData.stories.length - 1) {
            setCurrentStory(currentStory + 1)
            return 0
          } else {
            router.push('/home')
            return 100
          }
        }
        return prev + 1
      })
    }, 50)

    return () => clearInterval(interval)
  }, [currentStory, isPaused, router, storyData.stories.length])

  const handleNext = () => {
    if (currentStory < storyData.stories.length - 1) {
      setCurrentStory(currentStory + 1)
      setProgress(0)
    } else {
      router.push('/home')
    }
  }

  const handlePrevious = () => {
    if (currentStory > 0) {
      setCurrentStory(currentStory - 1)
      setProgress(0)
    }
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim()) {
      console.log('Sending message:', message)
      setMessage('')
    }
  }

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Progress Bars */}
      <div className="absolute top-0 left-0 right-0 flex gap-1 p-2 z-20">
        {storyData.stories.map((_, index) => (
          <div key={index} className="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white"
              initial={{ width: '0%' }}
              animate={{
                width: index === currentStory ? `${progress}%` : index < currentStory ? '100%' : '0%'
              }}
              transition={{ duration: 0.1 }}
            />
          </div>
        ))}
      </div>

      {/* Story Header */}
      <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-4 z-20">
        <div className="flex items-center gap-2">
          <Image
            src={storyData.user.avatar}
            alt={storyData.user.name}
            width={32}
            height={32}
            className="rounded-full border-2 border-white"
          />
          <div>
            <p className="text-white font-semibold text-sm">{storyData.user.name}</p>
            <p className="text-gray-300 text-xs">{currentStoryItem.timestamp}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <MoreHorizontal className="w-6 h-6 text-white cursor-pointer" />
          <X className="w-6 h-6 text-white cursor-pointer" onClick={() => router.push('/home')} />
        </div>
      </div>

      {/* Story Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="w-full h-full relative"
          onMouseDown={() => setIsPaused(true)}
          onMouseUp={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <Image
            src={currentStoryItem.image}
            alt="Story"
            fill
            className="object-cover"
          />
          
          {/* Story Text Overlay */}
          {currentStoryItem.text && (
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <p 
                className="text-4xl font-bold text-center drop-shadow-2xl"
                style={{ color: currentStoryItem.textColor }}
              >
                {currentStoryItem.text}
              </p>
            </div>
          )}
          
          {/* Navigation Areas */}
          <div className="absolute inset-0 flex">
            <div className="flex-1" onClick={handlePrevious} />
            <div className="flex-1" onClick={handleNext} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Story Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Send message"
            className="flex-1 px-4 py-3 bg-transparent border-2 border-white rounded-full text-white placeholder-gray-300 focus:outline-none"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            className="w-12 h-12 rounded-full bg-transparent border-2 border-white flex items-center justify-center"
          >
            <Heart className="w-6 h-6 text-white" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="submit"
            className="w-12 h-12 rounded-full bg-transparent border-2 border-white flex items-center justify-center"
          >
            <Send className="w-6 h-6 text-white" />
          </motion.button>
        </form>
      </div>
    </div>
  )
}
