// components/TrendingContent.js
import Post from './Post'
import TrendingTopics from './TrendingTopics'

const TrendingContent = ({ posts, topics }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-xl font-bold text-white">Top Posts</h2>
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
      
      <div>
        <TrendingTopics topics={topics} />
      </div>
    </div>
  )
}

export default TrendingContent