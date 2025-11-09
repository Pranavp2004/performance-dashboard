# Performance Dashboard (Next.js 14 + TypeScript)

## Setup
npm install
npm run dev

## Build (production)
npm run build
npm run start

## Features
- App Router (Server + Client split)
- Canvas based charts (Line, Bar, Scatter, Heatmap skeletons)
- Simulated real-time data (100ms ticks)
- Web Worker + OffscreenCanvas ready
- FPS & memory monitor
- Virtualized table skeleton
- No external charting libraries

## Performance testing
- Run production build (`npm run build`) before measuring
- Use Chrome DevTools -> Performance and Memory
- Observe FPS from built-in FPS counter component

## Deploy
Push to GitHub and connect to Vercel. Vercel auto-detects Next.js apps.
