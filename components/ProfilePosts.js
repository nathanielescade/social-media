// components/ProfilePosts.js
import Post from './Post'

const ProfilePosts = ({ posts }) => {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  )
}


export default ProfilePosts