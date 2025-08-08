// app/page.js
'use client'
import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import Feed from '@/components/Feed'
import Trending from '@/components/Trending'
import { motion } from 'framer-motion'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [trending, setTrending] = useState([])

  useEffect(() => {
    // Fetch initial posts
    const fetchPosts = async () => {
      const response = await fetch('/api/posts')
      const data = await response.json()
      setPosts(data)
    }

    // Fetch trending topics
    const fetchTrending = async () => {
      const response = await fetch('/api/trending')
      const data = await response.json()
      setTrending(data)
    }

    fetchPosts()
    fetchTrending()
  }, [])

  return (
    <div className="min-h-screen">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Sidebar - Hidden on Mobile */}
        <div className="hidden md:block md:w-1/4 lg:w-1/5">
          <div className="sticky top-24 h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <Sidebar />
          </div>
        </div>
        
        {/* Main Content */}
        <div className="w-full md:w-2/4 lg:w-2/4">
          <Feed posts={posts} setPosts={setPosts} />
        </div>
        
        {/* Right Sidebar - Hidden on Mobile */}
        <div className="hidden lg:block lg:w-1/4">
          <div className="sticky top-24 h-[calc(100vh-7rem)] overflow-y-auto pl-2">
            <Trending topics={trending} />
          </div>
        </div>
      </div>
    </div>
  )
}