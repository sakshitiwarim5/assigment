# Grootan Landing Page

A modern, responsive landing page for Grootan - a tech company offering smart, secure, and scalable digital solutions. Built with React, Vite, and Tailwind CSS.

## Features

- ✨ **Modern Hero Section** with animated graphics and gradient text
- 🎨 **Animated Arc Gallery** showing solutions with 3D perspective effects
- 📱 **Responsive Design** that works on all device sizes
- 🎯 **Multiple Sections** including Product Suite, Case Studies, and Tech Stack
- 💎 **Minimalistic Footer** with social links
- ⚡ **Fast Performance** with Vite bundling
- 🎭 **Smooth Animations** and transitions throughout
- 🌈 **Tailwind CSS** with custom gradients and styling

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **Styling**: Tailwind CSS 4.1.18 with PostCSS
- **Icons**: Lucide React 0.563.0
- **Animations**: Framer Motion 12.30.0 (optional)
- **Language**: JavaScript (ES6+)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- A modern web browser

## Installation

### 1. Clone or Download the Project

```bash
cd grootan-landing/grootan-ui
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:

- React and React DOM
- Vite and its plugins
- Tailwind CSS and PostCSS
- Lucide React icons
- ESLint and dev tools

### 3. Configure Tailwind CSS

The project already has Tailwind CSS v4 configured with:

- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS setup with @tailwindcss/postcss
- `src/index.css` - Tailwind imports

## Running the Project

### Development Server

Start the development server with hot module reloading:

```bash
npm run dev
```

The project will be available at `http://localhost:5173`

**Features:**

- Hot Module Replacement (HMR) - Changes reflect instantly
- Console Ninja integration for debugging
- Live reload on file changes

### Production Build

Create an optimized production build:

```bash
npm run build
```

This generates a `dist` folder with optimized assets ready for deployment.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Check code quality with ESLint:

```bash
npm run lint
```

## Project Structure

```
grootan-ui/
├── public/
│   └── logo.png              # Grootan logo
├── src/
│   ├── App.jsx               # Main landing page component
│   ├── index.css             # Tailwind CSS imports
│   ├── main.jsx              # React entry point
│   ├── App.css               # App-specific styles
│   └── assets/               # Images and media
├── index.html                # HTML entry point
├── package.json              # Project dependencies
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── eslint.config.js          # ESLint configuration
└── README.md                 # This file
```

## Main Components

### App.jsx

The main landing page component includes:

- **Navbar** - Fixed navigation with mobile menu
- **Hero Section** - Animated title and call-to-action
- **Solutions Section** - Arc gallery with perspective effects
- **Product Suite** - Digital solutions showcase (Verify, Audit, Vision)
- **Case Studies** - Featured case studies cards with navigation
- **Tech Stack** - Scrolling tech icon gallery
- **Footer** - Minimalistic footer with links

### TechStackIcon Component

Reusable component for displaying tech logos with animations and hover effects.

### ArcGalleryHero Component

Custom component creating an animated circular gallery with perspective transforms and responsive sizing.

## Customization

### Colors & Styling

Modify colors in `src/App.jsx` by changing Tailwind classes:

- Primary colors: `bg-blue-600`, `text-blue-400`
- Dark background: `bg-[#020617]`
- Gradient backgrounds: `bg-gradient-to-r from-[#020617] via-slate-800/40 to-slate-700/40`

### Content

Update content directly in `src/App.jsx`:

- Navigation links - Line ~170
- Hero text - Line ~320
- Product cards - Line ~650
- Case studies - Line ~845
- Footer links - Line ~1090

### Images

Replace placeholder images:

- Logo: `/public/logo.png`
- Gallery images: Update image URLs in `ArcGalleryHero` component (Line ~525)
- Case study images: Update in Case Studies section (Line ~860)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Images are optimized with lazy loading
- Tailwind CSS is tree-shaken in production
- Vite provides fast cold start and instant HMR
- Animations use CSS transforms for smooth 60fps performance

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy!

### Deploy to Netlify

1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy!

### Deploy to GitHub Pages

1. Update `vite.config.js` with your repository name as `base`
2. Run `npm run build`
3. Push the `dist` folder to `gh-pages` branch

## Troubleshooting

### Tailwind CSS not working?

Ensure `@tailwindcss/postcss` is installed and `postcss.config.js` is properly configured.

### Port 5173 already in use?

Vite will automatically use the next available port.

### Build errors?

Clear `node_modules` and `dist`, then run:

```bash
npm install
npm run build
```

## Dependencies

See `package.json` for complete list. Main dependencies:

- react@19.2.0
- react-dom@19.2.0
- vite@7.3.1
- tailwindcss@4.1.18
- @tailwindcss/postcss@4.1.18
- lucide-react@0.563.0
- framer-motion@12.30.0

## Contributing

Feel free to fork and submit pull requests for any improvements.

## License

This project is part of the Grootan branding and design system.

## Support

For issues or questions, please contact the development team.

---

**Last Updated**: February 2026
**Version**: 1.0.0
