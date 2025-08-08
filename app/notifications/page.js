// app/notifications/page.js
'use client'
import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import NotificationItem from '@/components/NotificationItem'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    // Fetch notifications
    const fetchNotifications = async () => {
      // Simulating API call
      const data = [
        {
          id: 1,
          type: 'like',
          user: { name: 'Alex Johnson', username: '@alexj' },
          post: { id: 42, content: 'Just had a breakthrough in my project!' },
          timestamp: '2 minutes ago',
          read: false
        },
        {
          id: 2,
          type: 'comment',
          user: { name: 'Sam Wilson', username: '@samwilson' },
          post: { id: 38, content: 'Built a new UI library today.' },
          comment: 'This is amazing! Can I use it in my project?',
          timestamp: '15 minutes ago',
          read: false
        },
        {
          id: 3,
          type: 'follow',
          user: { name: 'Taylor Reed', username: '@taylorreed' },
          timestamp: '1 hour ago',
          read: true
        },
        {
          id: 4,
          type: 'mention',
          user: { name: 'Jordan Lee', username: '@jordanlee' },
          post: { id: 35, content: 'The metaverse is just the beginning.' },
          comment: '@username what do you think about this?',
          timestamp: '3 hours ago',
          read: true
        },
        {
          id: 5,
          type: 'like',
          user: { name: 'Casey Smith', username: '@caseys' },
          post: { id: 30, content: 'Created this digital art today.' },
          timestamp: '5 hours ago',
          read: true
        }
      ]
      setNotifications(data)
    }

    fetchNotifications()
  }, [])

  const markAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })))
  }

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
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Notifications</h1>
                <p className="text-white text-opacity-80">Stay updated with your activity</p>
              </div>
              <button 
                onClick={markAllAsRead}
                className="px-4 py-2 bg-gray-900 bg-opacity-20 hover:bg-opacity-30 rounded-full text-white font-medium transition-all"
              >
                Mark all as read
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {notifications.map((notification) => (
              <NotificationItem 
                key={notification.id} 
                notification={notification} 
                markAsRead={markAsRead} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}