// app/search/page.js
'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Sidebar from '@/components/Sidebar'
import Post from '@/components/Post'


function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      const response = await fetch('/api/posts')
      const data = await response.json()
      
      // Filter posts based on search query
      const filteredPosts = data.filter(post => 
        post.content.toLowerCase().includes(query.toLowerCase()) ||
        post.username.toLowerCase().includes(query.toLowerCase())
      )
      
      setPosts(filteredPosts)
      setLoading(false)
    }

    if (query) {
      fetchPosts()
    }
  }, [query])

  if (loading) {
    return <div className="text-center py-8 text-white text-opacity-80">Loading...</div>
  }

  if (posts.length === 0) {
    return <div className="text-center py-8 text-white text-opacity-80">No results found for `{query}`</div>
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  )
}

export default function SearchPage() {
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
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-90 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white border-opacity-30 shadow-lg">
            <h1 className="text-3xl font-bold text-white mb-2">Search Results</h1>
            <p className="text-white text-opacity-80">Showing results for your search</p>
          </div>
          
          <Suspense fallback={<div className="text-center py-8 text-white text-opacity-80">Loading...</div>}>
            <SearchResults />
          </Suspense>
        </div>
      </div>
    </div>
  )
}