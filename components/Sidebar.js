// components/Sidebar.js
import Link from 'next/link'
import { HomeIcon, FireIcon, BellIcon, UserIcon, PlusCircleIcon } from '@heroicons/react/24/outline'
import { useState, useEffect } from 'react'

const Sidebar = () => {
  const [user, setUser] = useState({ name: 'User Name', username: '@username' })

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('neonSocialUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleNewPostClick = () => {
    // Emit a custom event that the Feed component will listen to
    window.dispatchEvent(new CustomEvent('openCreatePost'))
  }

  const navItems = [
    { name: 'Home', icon: HomeIcon, href: '/' },
    { name: 'Trending', icon: FireIcon, href: '/trending' },
    { name: 'Notifications', icon: BellIcon, href: '/notifications' },
    { name: 'Profile', icon: UserIcon, href: '/profile' },
  ]

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-70 backdrop-blur-lg rounded-2xl p-4 border border-white border-opacity-30 shadow-lg">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500">
          Neon Social
        </h1>
        <p className="text-white text-opacity-80 mt-1">Connect with everyone</p>
      </div>
      
      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link 
            key={item.name}
            href={item.href}
            className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white hover:bg-opacity-20 transition-all duration-300 group"
          >
            <item.icon className="h-6 w-6 text-white group-hover:text-yellow-300" />
            <span className="font-medium text-white">{item.name}</span>
          </Link>
        ))}
      </nav>
      
      <button 
        onClick={handleNewPostClick}
        className="mt-8 w-full py-3 px-4 bg-gradient-to-r from-yellow-400 to-red-500 rounded-xl font-bold flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity text-white"
      >
        <PlusCircleIcon className="h-5 w-5" />
        <span>New Post</span>
      </button>
      
      <div className="mt-8 pt-6 border-t border-white border-opacity-20">
        <Link href="/profile" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
            <span className="font-bold text-white">{user.name.charAt(0)}</span>
          </div>
          <div>
            <p className="font-medium text-white">{user.name}</p>
            <p className="text-white text-opacity-70 text-sm">{user.username}</p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Sidebar