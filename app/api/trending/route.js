// app/api/trending/route.js
export async function GET() {
  const topics = [
    { title: 'NeonDesign', posts: '12.4K' },
    { title: 'AIRevolution', posts: '8.7K' },
    { title: 'QuantumComputing', posts: '5.2K' },
    { title: 'Metaverse', posts: '9.8K' },
    { title: 'Web3', posts: '7.3K' },
  ]

  return Response.json(topics)
}