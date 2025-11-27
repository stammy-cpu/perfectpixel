# Lumina - AI Image & Video Enhancement Platform (Design)

## Overview

Lumina is a professional-grade AI-powered media enhancement design showcase. This is a pure frontend application designed for demonstrating the product to clients and for deployment on Vercel. All interactions are simulated with working buttons and toast notifications.

## User Preferences

- Pure frontend design only (no backend/database)
- All buttons must be functional
- Simple Vercel deployment

## Quick Start

### Development
```bash
cd PixelPerfect
npm install
npm run dev
```

### Production Build
```bash
cd PixelPerfect
npm run build
```

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Set the root directory to `PixelPerfect`
3. Build command: `npm run build`
4. Output directory: `dist`

Or use Vercel CLI:
```bash
cd PixelPerfect
npx vercel
```

## Project Structure

```
PixelPerfect/
├── client/
│   ├── src/
│   │   ├── components/     # UI components
│   │   │   ├── ui/         # shadcn/ui components
│   │   │   ├── hero.tsx    # Hero section with CTAs
│   │   │   ├── nav.tsx     # Navigation bar
│   │   │   ├── upload-zone.tsx  # File upload with simulated processing
│   │   │   └── feature-grid.tsx # Feature showcase
│   │   ├── pages/
│   │   │   ├── home.tsx    # Landing page
│   │   │   ├── auth.tsx    # Sign in/Sign up
│   │   │   ├── pricing.tsx # Pricing tiers
│   │   │   └── api-docs.tsx # API documentation
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities
│   │   ├── App.tsx         # Main app component
│   │   └── index.css       # Global styles
│   └── index.html
├── attached_assets/        # Generated images
├── dist/                   # Production build output
├── package.json
├── vite.config.ts
├── vercel.json            # Vercel deployment config
└── postcss.config.js
```

## Features

- **Hero Section**: Animated landing with CTAs that scroll to upload zone
- **File Upload**: Drag-and-drop with simulated AI processing and progress
- **Pricing Page**: Three-tier pricing with interactive buttons
- **API Documentation**: Code examples with copy functionality
- **Authentication**: Sign in/Sign up forms with simulated flows
- **Toast Notifications**: Feedback for all user interactions

## Technology Stack

- **React 19** with TypeScript
- **Vite** for fast builds
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations
- **shadcn/ui** component library
- **Wouter** for routing
- **Lucide React** for icons

## Design System

- Dark theme with bioluminescent accents
- Primary: Electric Violet (hsl 252 100% 68%)
- Secondary: Cyan (hsl 190 100% 50%)
- Fonts: DM Sans (body), Space Grotesk (headings)

## Recent Changes

- 2025-11-27: Converted to pure frontend design
  - Removed all backend code (server, database, API routes)
  - All buttons now have working interactions via toast notifications
  - Configured for simple Vercel static deployment
  - Upload zone simulates AI processing with progress animation
