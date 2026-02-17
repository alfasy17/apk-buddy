'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Type, Palette, Smile, ArrowLeft, Send } from 'lucide-react'
import Image from 'next/image'

const backgroundColors = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
]

const textColors = ['#FFFFFF', '#000000', '#FF6B6B', '#4ECDC4', '#FFE66D', '#A8E6CF']

export default function CreateStoryPage() {
  const router = useRouter()
  const [storyType, setStoryType] = useState<'image' | 'text'>('image')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [selectedBg, setSelectedBg] = useState(backgroundColors[0])
  const [textColor, setTextColor] = useState('#FFFFFF')
  const [fontSize, setFontSize] = useState(32)

  const handleImageSelect = () => {
    // Simulasi upload gambar
    setSelectedImage('https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800')
    setStoryType('image')
  }

  const handlePost = () => {
    alert('Story posted! 🎉')
    router.push('/home')
  }

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 z-20 bg-gradient-to-b from-black/50 to-transparent">
        <button onClick={() => router.push('/home')} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setStoryType('text')}
            className={`px-4 py-2 rounded-full font-semibold ${
              storyType === 'text' ? 'bg-white text-black' : 'bg-white/20 text-white'
            }`}
          >
            <Type className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleImageSelect}
            className={`px-4 py-2 rounded-full font-semibold ${
              storyType === 'image' ? 'bg-white text-black' : 'bg-white/20 text-white'
            }`}
          >
            📷
          </motion.button>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handlePost}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full font-bold shadow-lg"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Story Canvas */}
      <div className="w-full h-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          {storyType === 'image' && selectedImage ? (
            <motion.div
              key="image"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-md aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src={selectedImage}
                alt="Story"
                fill
                className="object-cover"
              />
              {text && (
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <p
                    style={{ 
                      color: textColor, 
                      fontSize: `${fontSize}px`,
                      textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                    }}
                    className="font-bold text-center"
                  >
                    {text}
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-md aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center p-8"
              style={{ background: selectedBg }}
            >
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your story..."
                style={{ 
                  color: textColor, 
                  fontSize: `${fontSize}px`
                }}
                className="w-full h-full bg-transparent text-center font-bold focus:outline-none resize-none placeholder-white/50"
                maxLength={150}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-20 bg-gradient-to-t from-black/50 to-transparent">
        <div className="max-w-md mx-auto space-y-4">
          {/* Background Colors */}
          {storyType === 'text' && (
            <div className="flex gap-2 justify-center">
              {backgroundColors.map((bg, index) => (
                <motion.button
                  key={index}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedBg(bg)}
                  className={`w-10 h-10 rounded-full ${
                    selectedBg === bg ? 'ring-4 ring-white' : ''
                  }`}
                  style={{ background: bg }}
                />
              ))}
            </div>
          )}

          {/* Text Controls */}
          <div className="flex gap-4 items-center justify-center">
            {/* Text Color */}
            <div className="flex gap-2">
              {textColors.map((color, index) => (
                <motion.button
                  key={index}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setTextColor(color)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    textColor === color ? 'border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            {/* Font Size */}
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <Type className="w-4 h-4 text-white" />
              <input
                type="range"
                min="20"
                max="60"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-24"
              />
            </div>
          </div>

          {/* Text Input for Image Stories */}
          {storyType === 'image' && (
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add text to your story..."
              className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm rounded-full text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white"
              maxLength={100}
            />
          )}
        </div>
      </div>
    </div>
  )
}
