"use client"

// components/BottomNav.js
import Link from 'next/link'
import { HomeIcon, FireIcon, BellIcon, UserIcon, PlusCircleIcon } from '@heroicons/react/24/outline'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const BottomNav = () => {
  const pathname = usePathname()
  const [activeItem, setActiveItem] = useState('home')

  useEffect(() => {
    // Update active item based on current path
    if (pathname === '/') setActiveItem('home')
    else if (pathname === '/trending') setActiveItem('trending')
    else if (pathname === '/notifications') setActiveItem('notifications')
    else if (pathname === '/profile') setActiveItem('profile')
  }, [pathname])

  const navItems = [
    { id: 'home', name: 'Home', icon: HomeIcon, href: '/' },
    { id: 'trending', name: 'Trending', icon: FireIcon, href: '/trending' },
    { id: 'new', name: 'New', icon: PlusCircleIcon, href: '#', action: 'newPost' },
    { id: 'notifications', name: 'Notifications', icon: BellIcon, href: '/notifications' },
    { id: 'profile', name: 'Profile', icon: UserIcon, href: '/profile' },
  ]

  const handleItemClick = (item) => {
    if (item.action === 'newPost') {
      // Emit a custom event that the Feed component will listen to
      window.dispatchEvent(new CustomEvent('openCreatePost'))
      return
    }
    setActiveItem(item.id)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 border-t border-white border-opacity-20 md:hidden">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => handleItemClick(item)}
            className={`flex flex-col items-center justify-center w-full h-full ${
              activeItem === item.id ? 'text-yellow-300' : 'text-white text-opacity-80'
            }`}
          >
            <item.icon className={`h-6 w-6 ${item.id === 'new' ? 'bg-gradient-to-r from-yellow-400 to-red-500 rounded-full p-1' : ''}`} />
            <span className="text-xs mt-1">{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default BottomNav