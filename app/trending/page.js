// app/trending/page.js
'use client'
import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import TrendingContent from '@/components/TrendingContent'

export default function TrendingPage() {
  const [trendingPosts, setTrendingPosts] = useState([])
  const [trendingTopics, setTrendingTopics] = useState([])

  useEffect(() => {
    // Fetch trending posts
    const fetchTrendingPosts = async () => {
      const response = await fetch('/api/posts')
      const data = await response.json()
      // Sort by likes to get trending posts
      const sorted = [...data].sort((a, b) => b.likes - a.likes)
      setTrendingPosts(sorted.slice(0, 5))
    }

    // Fetch trending topics
    const fetchTrendingTopics = async () => {
      const response = await fetch('/api/trending')
      const data = await response.json()
      setTrendingTopics(data)
    }

    fetchTrendingPosts()
    fetchTrendingTopics()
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
        <div className="w-full md:w-3/4 lg:w-3/4">
          <div className="bg-black bg-opacity-20 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white border-opacity-30 shadow-lg">
            <h1 className="text-3xl font-bold text-white mb-2">Trending Now</h1>
            <p className="text-white text-opacity-80">See what's popular on Neon Social</p>
          </div>
          
          <TrendingContent posts={trendingPosts} topics={trendingTopics} />
        </div>
      </div>
    </div>
  )
}