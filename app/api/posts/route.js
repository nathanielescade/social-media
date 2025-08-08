// app/api/posts/route.js
export async function GET() {
  const posts = [
    {
      id: 1,
      username: 'Alex Johnson',
      content: 'Just had a breakthrough in my project! The future is bright. 🌟✨',
      likes: 42,
      comments: [
        { id: 1, username: 'TechEnthusiast', text: 'This is amazing! Tell us more.', timestamp: '1 hour ago' },
        { id: 2, username: 'DataScientist', text: 'What technology are you using?', timestamp: '45 minutes ago' }
      ],
      shares: 2,
      timestamp: '2 hours ago',
      liked: false,
    },
    {
      id: 2,
      username: 'Sam Wilson',
      content: 'Built a new UI library today. Check it out! 🌈💻',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      likes: 128,
      comments: [],
      shares: 15,
      timestamp: '5 hours ago',
      liked: true,
    },
    {
      id: 3,
      username: 'Taylor Reed',
      content: 'New technology is going to change everything. The next decade will be revolutionary! ⚛️🚀',
      likes: 89,
      comments: [
        { id: 1, username: 'FutureFan', text: 'I\'ve been saying this for years!', timestamp: '3 hours ago' }
      ],
      shares: 7,
      timestamp: '1 day ago',
      liked: false,
    },
    {
      id: 4,
      username: 'Jordan Lee',
      content: 'Created this digital art today. What do you think? 🎨🖌️',
      image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=800&q=80',
      likes: 256,
      comments: [],
      shares: 32,
      timestamp: '1 day ago',
      liked: false,
    },
    {
      id: 5,
      username: 'Casey Smith',
      content: 'The metaverse is just the beginning. We\'re heading towards a fully integrated digital-physical reality. 🌐🔮',
      likes: 64,
      comments: [
        { id: 1, username: 'DigitalNomad', text: 'Can\'t wait for this future!', timestamp: '2 days ago' },
        { id: 2, username: 'Skeptic', text: 'I think we\'re still decades away.', timestamp: '1 day ago' }
      ],
      shares: 4,
      timestamp: '2 days ago',
      liked: true,
    },
  ]

  return Response.json(posts)
}