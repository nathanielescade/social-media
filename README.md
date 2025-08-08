

# Neon Social - Vibrant Social Network

A colorful, modern social media platform built with Next.js, featuring a vibrant neon theme and fully functional social features.

![Neon Social](https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80)

## Features

### 🎨 Design & UI
- **Vibrant Neon Theme**: Eye-catching gradient backgrounds with neon accents
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode**: Professional dark theme with colorful accents
- **Smooth Animations**: Fluid transitions using Framer Motion

### 🚀 Core Functionality
- **User Profiles**: Customizable profiles with bio, location, website, and stats
- **Post Creation**: Create posts with text and images
- **Social Interactions**: Like, comment, and share posts
- **Real-time Notifications**: Stay updated with your activity
- **Trending Content**: Discover popular posts and topics
- **Search Functionality**: Find posts and users easily

### 📱 Mobile Experience
- **Bottom Navigation**: Intuitive navigation for mobile users
- **Responsive Layout**: Optimized for all screen sizes
- **Touch-friendly**: Designed for mobile interaction

## Tech Stack

- **Frontend**: Next.js 13+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Notifications**: React Hot Toast
- **State Management**: React Hooks
- **Data Storage**: LocalStorage (for demo purposes)

## Getting Started

### Prerequisites
- Node.js 16.8 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nathanielescade/social-media.git
cd neon-social
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
neon-social/
├── app/
│   ├── api/
│   │   ├── posts/
│   │   └── trending/
│   ├── globals.css
│   ├── layout.js
│   ├── page.js
│   ├── profile/
│   ├── search/
│   ├── trending/
│   └── notifications/
├── components/
│   ├── Header.js
│   ├── Sidebar.js
│   ├── Feed.js
│   ├── Post.js
│   ├── CreatePost.js
│   ├── Trending.js
│   ├── NotificationItem.js
│   ├── ProfileHeader.js
│   ├── ProfileTabs.js
│   ├── ProfilePosts.js
│   ├── ProfileEditModal.js
│   └── BottomNav.js
├── public/
└── README.md
```

## Key Components

### Header
- Fixed navigation bar with logo and search
- Responsive mobile menu
- Desktop navigation links

### Sidebar
- User profile section
- Navigation links
- "New Post" button
- "Who to follow" suggestions

### Feed
- "What's happening?" input with media options
- Post creation form
- Post display with interactions

### Profile System
- Editable user profiles
- Profile tabs (Posts, Replies, Media, Likes)
- Profile statistics

### Search
- Real-time search functionality
- Search results page
- Content filtering

## Customization

### Colors
The neon theme uses vibrant gradients. You can customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      neon: {
        pink: '#ff10f0',
        blue: '#00d9ff',
        green: '#39ff14',
        yellow: '#ffff33',
        purple: '#bc13fe',
      },
    },
  },
}
```

### Layout
Adjust the responsive breakpoints and layout in the component files. The main layout uses:
- `hidden md:block` for desktop-only elements
- `md:hidden` for mobile-only elements
- `sticky` positioning for sidebars

## API Endpoints

The app includes mock API endpoints for demonstration:

- `/api/posts` - Returns sample posts
- `/api/trending` - Returns trending topics

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

- [ ] Real-time messaging
- [ ] Image/video uploads
- [ ] User authentication
- [ ] Backend integration
- [ ] Stories feature
- [ ] Groups/Communities
- [ ] Advanced search filters
- [ ] Dark/Light mode toggle
- [ ] Accessibility improvements

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Heroicons](https://heroicons.com/) for the beautiful icons
- [Unsplash](https://unsplash.com/) for the sample images

## Support

If you have any questions or feedback, please open an issue in the repository.

---

Built with ❤️ using Next.js and Tailwind CSS