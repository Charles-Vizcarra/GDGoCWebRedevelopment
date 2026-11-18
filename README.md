# GDGoC TUP Manila

This repository contains the redeveloped website for Google Developer Groups on Campus at TUP Manila.

## About the redevelopment


This redevelopment uses **Next.js 16, React 19, and JavaScript with JSX**. It preserves the site's content, responsive styling, and interactive behavior while organizing the experience as a Next.js App Router application.

### What changed and improved

- Replaced the Vite single-page app setup with Next.js App Router pages.
- Added separate, directly addressable pages for the home page, projects, and team.
- Added a member login page UI; authentication is not yet connected.
- Centralized shared document setup and theme behavior in the root layout.
- Added page-specific titles and descriptions using Next.js metadata.
- Kept the existing styles, static assets, and interaction script in Next.js's `public/` directory.

## Routes

- `/` — Home
- `/project` — Projects
- `/team` — Team
- `/login` — Member login UI (authentication not yet connected)

## Requirements

- Node.js 20.9 or later
- npm

## Install and run locally

Install the project dependencies, then start the Next.js development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server reloads the app as you make changes.

## Production build

To create and run an optimized production build:

```bash
npm run build
npm start
```
