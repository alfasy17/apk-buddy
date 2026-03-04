'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Upload, Image as ImageIcon, X, ArrowLeft, Home, Search, PlusSquare, Heart, User } from 'lucide-react'
import Link from 'next/link'

export default function CreatePage() {
  const router = useRouter()
  const [caption, setCaption] = useState('')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const handleImageSelect = () => {
    // Simulasi upload gambar
    setSelectedImage('https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800')
  }

  const handlePost = () => {
    if (selectedImage) {
      alert('Post berhasil dibuat! 🎉')
      router.push('/home')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 pb-20">
      {/* Header */}
      <header className="bg-white/80 border-b border-green-100 px-4 py-3 sticky top-0 z-10 shadow-lg backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/home">
            <ArrowLeft className="w-6 h-6 cursor-pointer hover:text-primary transition" />
          </Link>
          <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-purple-600">Create Post</h1>
          <button
            onClick={handlePost}
            disabled={!selectedImage}
            className={`font-semibold ${selectedImage ? 'text-primary' : 'text-gray-400'}`}
          >
            Share
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto p-6">
        {/* Image Upload Area */}
        {!selectedImage ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-white to-green-50/50 rounded-3xl p-12 text-center shadow-xl border border-green-200/50"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleImageSelect}
              className="cursor-pointer"
            >
              <motion.div 
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl"
              >
                <Upload className="w-16 h-16 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-purple-600">Upload Photo</h2>
              <p className="text-gray-600">Click to select a photo from your device</p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* Preview Image */}
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-gradient-to-r from-green-400 to-purple-400">
              <img
                src={selectedImage}
                alt="Preview"
                className="w-full aspect-square object-cover"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Caption Input */}
            <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-3xl p-6 shadow-lg border border-blue-200/50">
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
                className="w-full h-32 resize-none focus:outline-none text-gray-700 bg-transparent"
                maxLength={500}
              />
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <div className="flex gap-4">
                  <ImageIcon className="w-6 h-6 text-gray-400 cursor-pointer hover:text-primary transition" />
                </div>
                <span className="text-sm text-gray-400">{caption.length}/500</span>
              </div>
            </div>

            {/* Post Button */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(108, 92, 231, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePost}
              className="w-full bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 text-white py-4 rounded-2xl font-bold text-lg shadow-2xl"
            >
              🚀 Share Post
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
