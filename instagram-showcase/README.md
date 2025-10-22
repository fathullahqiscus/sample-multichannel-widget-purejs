# Mobile Developer Portfolio

An Instagram-style portfolio showcase for mobile developers to display their app projects in a beautiful, modern interface.

## 🚀 Features

- **Instagram-like Design**: Familiar and engaging UI pattern
- **Responsive Layout**: Works perfectly on all screen sizes
- **Interactive Grid**: Hover effects showing project details
- **Profile Section**: Display your bio, stats, website, and location
- **Modern Tech Stack**: Built with React, Vite, and Tailwind CSS

## 📱 Perfect For

- Mobile app developers (iOS, Android, React Native, Flutter)
- UI/UX designers showcasing mobile designs
- Anyone wanting to display app screenshots in a portfolio

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Fast build tool
- **Tailwind CSS v4** - Utility-first CSS framework
- **@tailwindcss/postcss** - PostCSS plugin for Tailwind

## 🏃‍♂️ Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## 📝 Customization

### Update Profile Information
Edit `src/App.jsx` to customize your profile:
```javascript
const profileData = {
  avatar: 'your-avatar-url',
  username: 'your_username',
  fullName: 'Your Name',
  bio: 'Your bio here',
  website: 'yourwebsite.com',
  location: 'Your Location'
}
```

### Add Your Projects
Update the `apps` array in `src/App.jsx`:
```javascript
const apps = [
  { 
    id: 1, 
    image: 'screenshot-url', 
    title: 'App Name', 
    likes: 245, 
    comments: 32 
  },
  // Add more projects...
]
```

## 📦 Project Structure

```
src/
├── components/
│   ├── Profile.jsx      # Profile header component
│   └── ImageGrid.jsx    # Project grid component
├── App.jsx              # Main app component
├── index.css            # Tailwind imports
└── main.jsx             # App entry point
```

## 🎨 Styling

This project uses Tailwind CSS v4 with the new `@tailwindcss/postcss` plugin. The configuration is in:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration

## 📄 License

MIT
