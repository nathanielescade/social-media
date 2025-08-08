// components/Feed.js
import { useState, useEffect } from 'react'
import Post from './Post'
import CreatePost from './CreatePost'
import toast from 'react-hot-toast'

const Feed = ({ posts, setPosts }) => {
  const [isCreating, setIsCreating] = useState(false)
  const [user, setUser] = useState({ name: 'User', username: '@user' })

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('neonSocialUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    const handleOpenCreatePost = () => {
      setIsCreating(true)
    }

    window.addEventListener('openCreatePost', handleOpenCreatePost)

    return () => {
      window.removeEventListener('openCreatePost', handleOpenCreatePost)
    }
  }, [])

  const handleCreatePost = (newPost) => {
    setPosts([newPost, ...posts])
    toast.success('Post created successfully!')
    setIsCreating(false)
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-90 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-30 shadow-lg">
        <div className="flex space-x-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center flex-shrink-0">
            <span className="font-bold text-white">{user.name.charAt(0)}</span>
          </div>
          <div className="flex-1 overflow-x-auto">
            <button 
              onClick={() => setIsCreating(true)}
              className="w-full bg-gray-700 bg-opacity-50 rounded-full py-3 px-4 text-sm text-left text-gray-300 hover:bg-opacity-70 transition-colors"
            >
              What`s happening, {user.name}?
            </button>
            
            <div className="flex items-center space-x-4 mt-4 ">
              <div className="flex items-center space-x-1 text-gray-400 hover:text-blue-400 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm">Photo</span>
              </div>
              
              <div className="flex items-center space-x-1 text-gray-400 hover:text-green-400 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="text-sm">Video</span>
              </div>
              
              <div className="flex items-center space-x-1 text-gray-400 hover:text-yellow-400 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">Location</span>
              </div>
              
              <div className="flex items-center space-x-1 text-gray-400 hover:text-pink-400 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm">Emoji</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {isCreating && (
        <CreatePost 
          onCreatePost={handleCreatePost} 
          onCancel={() => setIsCreating(false)} 
        />
      )}
      
      <div className="space-y-6">
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

export default Feed