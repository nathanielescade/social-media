// components/ProfileTabs.js
const ProfileTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'posts', label: 'Posts' },
    { id: 'replies', label: 'Replies' },
    { id: 'media', label: 'Media' },
    { id: 'likes', label: 'Likes' },
  ]

  return (
    <div className="flex border-b border-white border-opacity-20 overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`py-3 px-4 sm:px-6 font-medium relative whitespace-nowrap ${
            activeTab === tab.id 
              ? 'text-white' 
              : 'text-white text-opacity-60 hover:text-opacity-100'
          }`}
        >
          {tab.label}
          {activeTab === tab.id && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-red-500 rounded-t-full"></div>
          )}
        </button>
      ))}
    </div>
  )
}

export default ProfileTabs