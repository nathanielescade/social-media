// components/Post.js
import { useState } from 'react'
import { HeartIcon, ChatBubbleLeftIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid'
import Image from 'next/image'
import toast from 'react-hot-toast'

const Post = ({ post }) => {
  const [liked, setLiked] = useState(post.liked || false)
  const [likesCount, setLikesCount] = useState(post.likes || 0)
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [comments, setComments] = useState(post.comments || [])

  const handleLike = () => {
    if (liked) {
      setLikesCount(likesCount - 1)
      toast('You removed your like')
    } else {
      setLikesCount(likesCount + 1)
      toast('You liked this post!')
    }
    setLiked(!liked)
  }

  const handleAddComment = () => {
    if (newComment.trim() === '') return
    
    // Get user from localStorage
    let user = { name: 'User', username: '@user' }
    const savedUser = localStorage.getItem('neonSocialUser')
    if (savedUser) {
      user = JSON.parse(savedUser)
    }
    
    const comment = {
      id: comments.length + 1,
      username: user.username,
      name: user.name,
      text: newComment,
      timestamp: 'Just now'
    }
    
    setComments([...comments, comment])
    setNewComment('')
    toast('Comment added!')
  }

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-70 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-30 shadow-lg">
      <div className="flex items-start space-x-4">
        <div className="h-12 w-12 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 flex items-center justify-center">
          <span className="font-bold text-white">{post.username.charAt(0)}</span>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white">{post.username}</h3>
              <p className="text-white text-opacity-60 text-sm">{post.timestamp}</p>
            </div>
          </div>
          
          <p className="mt-3 text-white">{post.content}</p>
          
          {post.image && (
            <div className="mt-4 rounded-xl overflow-hidden">
              <Image 
                src={post.image} 
                alt="Post content" 
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          )}
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white border-opacity-20">
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleLike}
                className="flex items-center space-x-1 text-white text-opacity-80 hover:text-red-400 transition-colors"
              >
                {liked ? (
                  <HeartSolid className="h-5 w-5 text-red-400" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
                <span>{likesCount}</span>
              </button>
              
              <button 
                onClick={() => setShowComments(!showComments)}
                className="flex items-center space-x-1 text-white text-opacity-80 hover:text-blue-400 transition-colors"
              >
                <ChatBubbleLeftIcon className="h-5 w-5" />
                <span>{comments.length}</span>
              </button>
              
              <button className="flex items-center space-x-1 text-white text-opacity-80 hover:text-green-400 transition-colors">
                <ArrowUpTrayIcon className="h-5 w-5" />
                <span>{post.shares || 0}</span>
              </button>
            </div>
          </div>
          
          {showComments && (
            <div className="mt-6 pt-4 border-t border-white border-opacity-20">
              <div className="flex space-x-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                  <span className="font-bold text-xs">U</span>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="w-full bg-white bg-opacity-20 rounded-full py-2 px-4 text-sm text-white placeholder-white placeholder-opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                  />
                </div>
              </div>
              
              <div className="mt-4 space-y-4 max-h-60 overflow-y-auto">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                      <span className="font-bold text-xs">{comment.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 bg-white bg-opacity-10 rounded-2xl p-3">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-white">{comment.name}</h4>
                        <span className="text-xs text-white text-opacity-60">{comment.timestamp}</span>
                      </div>
                      <p className="mt-1 text-sm text-white">{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Post