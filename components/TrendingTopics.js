// components/TrendingTopics.js
import { FireIcon } from '@heroicons/react/24/outline'

const TrendingTopics = ({ topics }) => {
  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-70 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-30 shadow-lg">
      <div className="flex items-center space-x-2 mb-6">
        <FireIcon className="h-6 w-6 text-yellow-400" />
        <h2 className="text-xl font-bold text-white">Trending Topics</h2>
      </div>
      
      <div className="space-y-4">
        {topics.map((topic, index) => (
          <div key={index} className="pb-4 border-b border-white border-opacity-20 last:border-0 last:pb-0">
            <div className="flex justify-between">
              <h3 className="font-bold text-green-400">#{topic.title}</h3>
              <span className="text-xs bg-green-400 bg-opacity-20 text-white font-bold py-1 px-2 rounded-full">
                #{index + 1}
              </span>
            </div>
            <p className="text-white text-opacity-60 text-sm mt-1">{topic.posts} posts</p>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-white border-opacity-20">
        <h3 className="font-bold text-white mb-3">Who to follow</h3>
        <div className="space-y-4">
          {['Alex Johnson', 'Sam Wilson', 'Taylor Reed'].map((user, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                  index === 0 ? 'bg-gradient-to-r from-yellow-400 to-red-500' : 
                  index === 1 ? 'bg-gradient-to-r from-green-400 to-blue-500' : 
                  'bg-gradient-to-r from-purple-400 to-pink-500'
                }`}>
                  <span className="font-bold text-white">{user.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-medium text-white">{user}</p>
                  <p className="text-white text-opacity-60 text-sm">@{user.toLowerCase().replace(' ', '')}</p>
                </div>
              </div>
              <button className="text-xs bg-blue-400 bg-opacity-20 text-white py-1 px-3 rounded-full hover:bg-opacity-30">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TrendingTopics