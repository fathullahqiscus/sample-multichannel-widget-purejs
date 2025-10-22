import Profile from './components/Profile'
import ImageGrid from './components/ImageGrid'

function App() {
  // Mobile app portfolio data
  const apps = [
    { 
      id: 1, 
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=1200&fit=crop'
      ],
      title: 'E-Commerce App', 
      category: 'Mobile Application',
      description: 'A full-featured e-commerce mobile application with seamless shopping experience, secure payment integration, and real-time order tracking.',
      techStack: ['React Native', 'Redux', 'Firebase', 'Stripe API', 'Node.js'],
      features: ['Product catalog with search', 'Shopping cart & wishlist', 'Secure payment gateway', 'Order tracking', 'Push notifications'],
      likes: 245, 
      comments: 32,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 2, 
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=1200&fit=crop'
      ],
      title: 'Fitness Tracker', 
      category: 'Health & Fitness',
      description: 'Track your workouts, monitor progress, and achieve your fitness goals with this comprehensive fitness tracking application.',
      techStack: ['Flutter', 'Dart', 'SQLite', 'HealthKit', 'Google Fit'],
      features: ['Workout logging', 'Progress charts', 'Calorie tracking', 'Exercise library', 'Goal setting'],
      likes: 189, 
      comments: 28,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 3, 
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=1200&fit=crop'
      ],
      title: 'Food Delivery', 
      category: 'Food & Dining',
      description: 'Order food from your favorite restaurants with real-time tracking, multiple payment options, and exclusive deals.',
      techStack: ['React Native', 'TypeScript', 'GraphQL', 'MongoDB', 'Socket.io'],
      features: ['Restaurant discovery', 'Real-time order tracking', 'Multiple payment methods', 'Rating & reviews', 'Promo codes'],
      likes: 312, 
      comments: 45,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 4, 
      image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=400&h=600&fit=crop', 
      title: 'Travel Planner', 
      category: 'Travel & Tourism',
      description: 'Plan your perfect trip with itinerary management, booking integration, and travel recommendations powered by AI.',
      techStack: ['Swift', 'SwiftUI', 'CoreData', 'MapKit', 'REST API'],
      features: ['Trip planning', 'Hotel & flight booking', 'Interactive maps', 'Budget tracking', 'Offline access'],
      likes: 278, 
      comments: 38,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 5, 
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=600&fit=crop', 
      title: 'Music Player', 
      category: 'Entertainment',
      description: 'Stream millions of songs, create playlists, and discover new music with this feature-rich music streaming application.',
      techStack: ['Kotlin', 'Jetpack Compose', 'ExoPlayer', 'Room DB', 'Retrofit'],
      features: ['Music streaming', 'Playlist creation', 'Offline mode', 'Lyrics display', 'Audio equalizer'],
      likes: 201, 
      comments: 24,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 6, 
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=600&fit=crop', 
      title: 'Banking App', 
      category: 'Finance',
      description: 'Secure mobile banking with instant transfers, bill payments, and comprehensive financial management tools.',
      techStack: ['React Native', 'Redux Toolkit', 'Biometric Auth', 'Plaid API', 'AWS'],
      features: ['Account management', 'Instant transfers', 'Bill payments', 'Transaction history', 'Biometric security'],
      likes: 334, 
      comments: 52,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 7, 
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=600&fit=crop', 
      title: 'Social Network', 
      category: 'Social Media',
      description: 'Connect with friends, share moments, and discover content in this engaging social networking platform.',
      techStack: ['Flutter', 'Firebase', 'Cloud Firestore', 'FCM', 'GetX'],
      features: ['Post sharing', 'Stories', 'Direct messaging', 'Live streaming', 'Content discovery'],
      likes: 412, 
      comments: 67,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 8, 
      image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=400&h=600&fit=crop', 
      title: 'Weather App', 
      category: 'Utilities',
      description: 'Get accurate weather forecasts, severe weather alerts, and detailed meteorological data for any location worldwide.',
      techStack: ['SwiftUI', 'Combine', 'CoreLocation', 'WeatherKit', 'Charts'],
      features: ['7-day forecast', 'Hourly updates', 'Weather alerts', 'Multiple locations', 'Weather maps'],
      likes: 156, 
      comments: 19,
      demoUrl: '#',
      githubUrl: '#'
    },
    { 
      id: 9, 
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=600&fit=crop', 
      title: 'Task Manager', 
      category: 'Productivity',
      description: 'Boost your productivity with smart task management, project collaboration, and time tracking features.',
      techStack: ['React Native', 'MobX', 'Realm', 'Push Notifications', 'Calendar API'],
      features: ['Task organization', 'Project management', 'Time tracking', 'Team collaboration', 'Calendar sync'],
      likes: 223, 
      comments: 31,
      demoUrl: '#',
      githubUrl: '#'
    },
  ]

  const profileData = {
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    fullName: 'Alex Johnson',
    title: 'Senior Mobile Developer | iOS & Android Specialist',
    bio: 'Experienced mobile developer with 5+ years building high-performance native and cross-platform applications. Specialized in React Native, Flutter, Swift, and Kotlin. Proven track record of delivering scalable solutions for startups and enterprise clients.',
    posts: apps.length,
    experience: '5+',
    clients: '50',
    rating: '4.9★',
    email: 'alex.johnson@example.com',
    linkedin: 'https://linkedin.com/in/yourprofile',
    github: 'https://github.com/yourprofile',
    location: 'San Francisco, CA',
    skills: [
      'React Native',
      'Flutter',
      'Swift',
      'Kotlin',
      'TypeScript',
      'Firebase',
      'Redux',
      'REST APIs',
      'GraphQL',
      'CI/CD',
      'App Store Optimization',
      'UI/UX Design'
    ]
  }

  return (
    <div className="min-h-screen bg-white">
      <Profile data={profileData} />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <ImageGrid products={apps} />
      </div>
    </div>
  )
}

export default App
