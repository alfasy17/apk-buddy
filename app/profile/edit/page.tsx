'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Camera, User, Mail, MapPin, Link as LinkIcon, Save } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function EditProfilePage() {
  const router = useRouter()
  const [profileImage, setProfileImage] = useState('https://ui-avatars.com/api/?name=User&background=6C5CE7&color=fff&bold=true&size=128')
  const [formData, setFormData] = useState({
    name: 'Your Name',
    username: 'username',
    bio: 'Living my best life 🌟',
    email: 'demo@buddy.com',
    location: 'San Francisco',
    website: 'https://buddy.com'
  })

  const handleImageUpload = () => {
    // Simulasi upload foto
    const randomNum = Math.floor(Math.random() * 70) + 1
    setProfileImage(`https://i.pravatar.cc/150?img=${randomNum}`)
  }

  const handleSave = () => {
    alert('Profile updated successfully! 🎉')
    router.push('/profile')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 border-b border-pink-100 px-4 py-3 sticky top-0 z-10 shadow-lg backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/profile">
            <ArrowLeft className="w-6 h-6 cursor-pointer hover:text-primary transition" />
          </Link>
          <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">
            Edit Profile
          </h1>
          <button onClick={handleSave} className="text-primary font-bold">
            Save
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto p-6">
        {/* Profile Picture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-white to-purple-50/30 rounded-3xl p-8 shadow-lg border border-purple-200/50 mb-6"
        >
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 p-1 shadow-xl">
                <div className="w-full h-full rounded-full border-4 border-white overflow-hidden">
                  <Image
                    src={profileImage}
                    alt="Profile"
                    width={128}
                    height={128}
                  />
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleImageUpload}
                className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white"
              >
                <Camera className="w-5 h-5 text-white" />
              </motion.button>
            </div>
            <p className="text-sm text-gray-600">Click camera to change photo</p>
          </div>
        </motion.div>

        {/* Form Fields */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Name */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md border border-purple-100/50">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <User className="w-4 h-4 text-purple-500" />
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-2 bg-gradient-to-r from-purple-50/50 to-pink-50/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />
          </div>

          {/* Username */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md border border-purple-100/50">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <User className="w-4 h-4 text-blue-500" />
              Username
            </label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              className="w-full px-4 py-2 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Bio */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md border border-purple-100/50">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Mail className="w-4 h-4 text-pink-500" />
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 bg-gradient-to-r from-pink-50/50 to-purple-50/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 transition resize-none"
            />
          </div>

          {/* Email */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md border border-purple-100/50">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Mail className="w-4 h-4 text-green-500" />
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-2 bg-gradient-to-r from-green-50/50 to-blue-50/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            />
          </div>

          {/* Location */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md border border-purple-100/50">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="w-4 h-4 text-red-500" />
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full px-4 py-2 bg-gradient-to-r from-red-50/50 to-pink-50/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            />
          </div>

          {/* Website */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-md border border-purple-100/50">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <LinkIcon className="w-4 h-4 text-blue-500" />
              Website
            </label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({...formData, website: e.target.value})}
              className="w-full px-4 py-2 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(108, 92, 231, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-4 rounded-2xl font-bold text-lg shadow-2xl flex items-center justify-center gap-2"
          >
            <Save className="w-6 h-6" />
            Save Changes
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
