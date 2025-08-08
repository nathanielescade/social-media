// app/profile/page.js
'use client'
import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import ProfileHeader from '@/components/ProfileHeader'
import ProfileTabs from '@/components/ProfileTabs'
import ProfilePosts from '@/components/ProfilePosts'

export default function ProfilePage() {
  const [user, setUser] = useState({ 
    name: 'User Name', 
    username: '@username',
    bio: 'This is my bio. I love connecting with people on Neon Social!',
    location: 'San Francisco, CA',
    website: 'https://example.com',
    joinDate: 'January 2023',
    following: 245,
    followers: 1280,
    posts: 42
  })
  const [activeTab, setActiveTab] = useState('posts')
  const [userPosts, setUserPosts] = useState([])

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('neonSocialUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    // Fetch user posts
    const fetchUserPosts = async () => {
      const response = await fetch('/api/posts')
      const data = await response.json()
      setUserPosts(data.slice(0, 5)) // Just show some posts for demo
    }

    fetchUserPosts()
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
          <ProfileHeader user={user} setUser={setUser} />
          
          <div className="mt-6 bg-black bg-opacity-20 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-30 shadow-lg">
            <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <div className="mt-4">
              {activeTab === 'posts' && <ProfilePosts posts={userPosts} />}
              {activeTab === 'replies' && <div className="text-center py-8 text-white text-opacity-80">No replies yet</div>}
              {activeTab === 'media' && <div className="text-center py-8 text-white text-opacity-80">No media yet</div>}
              {activeTab === 'likes' && <div className="text-center py-8 text-white text-opacity-80">No liked posts yet</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}