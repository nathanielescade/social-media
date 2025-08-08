// components/CreatePost.js
import { useState, useEffect } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'

const CreatePost = ({ onCreatePost, onCancel }) => {
  const [content, setContent] = useState('')
  const [image, setImage] = useState(null)
  const [user, setUser] = useState({ name: 'User', username: '@user' })

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('neonSocialUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newPost = {
      id: Date.now(),
      username: user.name,
      content,
      image,
      likes: 0,
      comments: [],
      shares: 0,
      timestamp: 'Just now',
      liked: false,
    }
    
    onCreatePost(newPost)
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-90 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-30 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white">Create a Post</h2>
        <button 
          onClick={onCancel}
          className="text-white hover:text-gray-200"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's happening?"
          className="w-full bg-gray-700 bg-opacity-50 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-yellow-300 min-h-[120px] text-white placeholder-gray-300"
          required
        />
        
        {image && (
          <div className="mt-4 rounded-xl overflow-hidden">
            <Image 
              src={image} 
              alt="Preview" 
              width={800}
              height={600}
              className="w-full h-auto object-cover"
              style={{ maxHeight: '320px' }}
            />
          </div>
        )}
        
        <div className="flex justify-between items-center mt-4">
          <div>
            <label className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Add Image</span>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleImageUpload}
              />
            </label>
          </div>
          
          <button
            type="submit"
            className="py-2 px-6 bg-gradient-to-r from-yellow-400 to-red-500 rounded-xl font-bold hover:opacity-90 transition-opacity text-white"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreatePost