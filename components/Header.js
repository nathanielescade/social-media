"use client"
// components/Header.js
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { HomeIcon, FireIcon, BellIcon, UserIcon, MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
      setMobileMenuOpen(false)
    }
  }

  const handleLinkClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center" onClick={handleLinkClick}>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 flex items-center justify-center">
                <span className="font-bold text-white">N</span>
              </div>
              <span className="ml-2 text-xl font-bold text-white hidden sm:block">Neon Social</span>
            </Link>
          </div>

          {/* Search Bar - Hidden on Mobile */}
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-300" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-full bg-indigo-500 bg-opacity-30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent"
              />
            </form>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium flex items-center">
                <HomeIcon className="h-5 w-5 mr-1" />
                <span>Home</span>
              </Link>
              <Link href="/trending" className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium flex items-center">
                <FireIcon className="h-5 w-5 mr-1" />
                <span>Trending</span>
              </Link>
              <Link href="/notifications" className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium flex items-center">
                <BellIcon className="h-5 w-5 mr-1" />
                <span>Notifications</span>
              </Link>
              <Link href="/profile" className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium flex items-center">
                <UserIcon className="h-5 w-5 mr-1" />
                <span>Profile</span>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-yellow-300 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-indigo-700 bg-opacity-90">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <form onSubmit={handleSearch} className="relative px-3 py-2">
              <div className="absolute inset-y-0 left-3 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-300" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-full bg-indigo-500 bg-opacity-30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent"
              />
            </form>
            <Link href="/" className="text-white hover:text-yellow-300 block px-3 py-2 rounded-md text-base font-medium" onClick={handleLinkClick}>
              <HomeIcon className="h-5 w-5 inline mr-2" />
              Home
            </Link>
            <Link href="/trending" className="text-white hover:text-yellow-300 block px-3 py-2 rounded-md text-base font-medium" onClick={handleLinkClick}>
              <FireIcon className="h-5 w-5 inline mr-2" />
              Trending
            </Link>
            <Link href="/notifications" className="text-white hover:text-yellow-300 block px-3 py-2 rounded-md text-base font-medium" onClick={handleLinkClick}>
              <BellIcon className="h-5 w-5 inline mr-2" />
              Notifications
            </Link>
            <Link href="/profile" className="text-white hover:text-yellow-300 block px-3 py-2 rounded-md text-base font-medium" onClick={handleLinkClick}>
              <UserIcon className="h-5 w-5 inline mr-2" />
              Profile
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header