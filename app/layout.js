// app/layout.js
import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Neon Social - Vibrant Social Network',
  description: 'A colorful social media platform for everyone',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen`}>
        <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-500">
          <div className="bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 min-h-screen">
            <Header />
            <div className="pt-16 pb-16 md:pb-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
              </div>
            </div>
            <BottomNav />
            <Toaster position="top-right" />
          </div>
        </div>
      </body>
    </html>
  )
}