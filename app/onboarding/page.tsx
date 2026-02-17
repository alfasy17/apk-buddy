'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Users, MessageCircle, Heart } from 'lucide-react'

const slides = [
  {
    icon: Users,
    title: 'Connect with Friends',
    description: 'Find and connect with people who share your interests',
    color: 'from-blue-500 to-purple-500'
  },
  {
    icon: MessageCircle,
    title: 'Chat & Share',
    description: 'Share moments and chat with your friends in real-time',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Heart,
    title: 'Build Community',
    description: 'Create meaningful connections and build your community',
    color: 'from-pink-500 to-red-500'
  }
]

export default function OnboardingPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const router = useRouter()

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      router.push('/login')
    }
  }

  const handleSkip = () => {
    router.push('/login')
  }

  const Icon = slides[currentSlide].icon

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <motion.div
              className={`w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br ${slides[currentSlide].color} flex items-center justify-center`}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Icon className="w-16 h-16 text-white" />
            </motion.div>
            
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              {slides[currentSlide].title}
            </h2>
            <p className="text-gray-600 text-lg max-w-md">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2 mt-12">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6 space-y-3">
        <button
          onClick={handleNext}
          className="w-full bg-primary text-white py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-opacity-90 transition"
        >
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          <ChevronRight className="w-5 h-5" />
        </button>
        
        {currentSlide < slides.length - 1 && (
          <button
            onClick={handleSkip}
            className="w-full text-gray-600 py-4 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  )
}
