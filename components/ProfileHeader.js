// components/ProfileHeader.js
import { useState } from 'react'
import { PencilIcon } from '@heroicons/react/24/outline'
import ProfileEditModal from './ProfileEditModal'

const ProfileHeader = ({ user, setUser }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const handleSaveProfile = (updatedUser) => {
    setUser(updatedUser)
    localStorage.setItem('neonSocialUser', JSON.stringify(updatedUser))
    setIsEditModalOpen(false)
  }

  const handleEditProfileClick = () => {
    setIsEditModalOpen(true)
  }

  return (
    <>
      {/* <div cla */}
      
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-90 backdrop-blur-lg rounded-b-2xl p-6 border border-white border-opacity-30 shadow-lg -mt-1">
        <div className="flex flex-col md:flex-row">
          <div className="flex-shrink-0 -mt-16 mb-4 md:mb-0 md:mr-6">
            <div className="h-32 w-32 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 flex items-center justify-center border-4 border-white">
              <span className="font-bold text-white text-4xl">{user.name.charAt(0)}</span>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                <p className="text-white text-opacity-80">{user.username}</p>
              </div>
              
              <div className="mt-4 md:mt-0 flex space-x-3">
                <button 
                  onClick={handleEditProfileClick}
                  className="px-4 py-2 bg-black bg-opacity-20 hover:bg-opacity-30 rounded-full text-white font-medium transition-all"
                >
                  Edit Profile
                </button>
                <button className="px-4 py-2 bg-black bg-opacity-20 hover:bg-opacity-30 rounded-full text-white font-medium transition-all">
                  Share Profile
                </button>
              </div>
            </div>
            
            <p className="mt-3 text-white">{user.bio}</p>
            
            <div className="mt-3 flex flex-wrap gap-4 text-white text-opacity-80 text-sm">
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {user.location}
              </span>
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <a href={user.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {user.website.replace('https://', '')}
                </a>
              </span>
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Joined {user.joinDate}
              </span>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-6">
              <div>
                <span className="font-bold text-white">{user.posts}</span>
                <span className="text-white text-opacity-80 ml-1">Posts</span>
              </div>
              <div>
                <span className="font-bold text-white">{user.following}</span>
                <span className="text-white text-opacity-80 ml-1">Following</span>
              </div>
              <div>
                <span className="font-bold text-white">{user.followers}</span>
                <span className="text-white text-opacity-80 ml-1">Followers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {isEditModalOpen && (
        <ProfileEditModal 
          user={user} 
          onSave={handleSaveProfile} 
          onClose={() => setIsEditModalOpen(false)} 
        />
      )}
    </>
  )
}

export default ProfileHeader