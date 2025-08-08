// components/NotificationItem.js
import { HeartIcon, ChatBubbleLeftIcon, UserPlusIcon, AtSymbolIcon } from '@heroicons/react/24/outline'

import Link from 'next/link'

const NotificationItem = ({ notification, markAsRead }) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'like':
        return <HeartIcon className="h-5 w-5 text-red-400" />
      case 'comment':
        return <ChatBubbleLeftIcon className="h-5 w-5 text-blue-400" />
      case 'follow':
        return <UserPlusIcon className="h-5 w-5 text-green-400" />
      case 'mention':
        return <AtSymbolIcon className="h-5 w-5 text-yellow-400" />
      default:
        return null
    }
  }

  const getMessage = () => {
    switch (notification.type) {
      case 'like':
        return (
          <>
            <span className="font-semibold">{notification.user.name}</span> liked your post
          </>
        )
      case 'comment':
        return (
          <>
            <span className="font-semibold">{notification.user.name}</span> commented on your post: `{notification.comment}`
          </>
        )
      case 'follow':
        return (
          <>
            <span className="font-semibold">{notification.user.name}</span> started following you
          </>
        )
      case 'mention':
        return (
          <>
            <span className="font-semibold">{notification.user.name}</span> mentioned you in a comment
          </>
        )
      default:
        return null
    }
  }

  const handleClick = () => {
    if (!notification.read) {
      markAsRead(notification.id)
    }
  }

  return (
    <Link 
      href={notification.type === 'follow' ? `/profile/${notification.user.username}` : `/post/${notification.post.id}`}
      onClick={handleClick}
  className={`block p-4 rounded-2xl transition-all ${
    notification.read 
      ? 'bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-50 hover:bg-opacity-70' 
      : 'bg-gradient-to-br from-blue-900 to-purple-900 bg-opacity-70 hover:bg-opacity-90'
  }`}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-4 mt-1">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-white">
              {getMessage()}
            </p>
            {!notification.read && (
              <span className="flex-shrink-0 h-2 w-2 rounded-full bg-yellow-400"></span>
            )}
          </div>
          <p className="text-white text-opacity-60 text-sm mt-1">{notification.timestamp}</p>
          {(notification.type === 'like' || notification.type === 'comment' || notification.type === 'mention') && (
            <p className="text-white text-opacity-80 text-sm mt-2 truncate">{notification.post.content}</p>
          )}
        </div>
      </div>
    </Link>
  )
}

export default NotificationItem