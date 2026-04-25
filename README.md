# Josh More BW - Official Website

A modern, elegant website for gospel artist Josh More BW (Ogaufi Joshua Molokoane), featuring his music, gallery, and contact information.

## Tech Stack

- **React 18.3.1** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons
- **React Slick** - Image carousel

## Local Development

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Note: If you get carousel-related errors, ensure slick-carousel is installed:
# pnpm add slick-carousel

# Start development server
pnpm run dev
```

The site will be available at `http://localhost:5173`

## Deploying to Netlify

### Option 1: Deploy via Netlify UI (Recommended)

1. **Push your code to Git**
   - Create a repository on GitHub, GitLab, or Bitbucket
   - Push this project to your repository

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com) and sign up/login
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider and select your repository

3. **Configure Build Settings**
   - **Build command:** `pnpm run build` or `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 or higher (set in Environment variables)

4. **Deploy**
   - Click "Deploy site"
   - Netlify will automatically build and deploy your site
   - You'll get a unique URL like `https://your-site-name.netlify.app`

### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Build the project
pnpm run build

# Deploy to Netlify
netlify deploy --prod
```

Follow the prompts to authorize and configure your deployment.

## Build Configuration

### netlify.toml (Optional)

Create a `netlify.toml` file in the root directory for advanced configuration:

```toml
[build]
  command = "pnpm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This configuration:
- Sets the build command and output directory
- Specifies Node.js version
- Handles client-side routing with redirects

## Custom Domain Setup

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow instructions to configure DNS
4. Netlify will automatically provision SSL certificate

## Important Notes

- **Asset Imports**: This project uses special `figma:asset` imports for images. The build process handles these automatically.
- **Environment**: Make sure Node.js version 18+ is used in Netlify build settings
- **Package Manager**: If using pnpm, ensure Netlify uses pnpm by setting the environment variable `NPM_FLAGS=--shamefully-hoist` or use npm instead

## Troubleshooting

### Build fails on Netlify

1. Check Node.js version is set to 18 or higher
2. Clear cache and retry deployment
3. Ensure all dependencies are in `package.json`

### Images not loading

- Verify image paths in `/src/imports/` directory
- Check that build process includes all assets

### YouTube video not autoplay

- Browsers may block autoplay with sound
- The video is set to mute on autoplay to comply with browser policies

## Contact Information

For bookings and inquiries:
- **Email**: joshuamolokoane@gmail.com
- **Phone**: +267 7661 8492 / +267 7819 1672
- **YouTube**: [@JoshMoreBW](https://www.youtube.com/@JoshMoreBW)

## License

© 2026 Josh More BW. All rights reserved.
