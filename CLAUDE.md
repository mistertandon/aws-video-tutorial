# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Next.js 16 Breaking Changes

This project uses **Next.js 16.2.4** with **React 19**, which have significant breaking changes from earlier versions. **Always consult `node_modules/next/dist/docs/` before writing code** - APIs and conventions may differ from your training data.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

- **Framework**: Next.js 16 App Router with React 19
- **React Compiler**: Enabled (`reactCompiler: true` in next.config.mjs)
- **Styling**: CSS Modules with CSS variables for theming
- **Fonts**: Geist Sans and Geist Mono via next/font

### Project Structure

```
src/app/
├── layout.js       # Root layout with fonts and metadata
├── page.js         # Home page with video player
├── globals.css     # Global styles
└── page.module.css # Page-specific styles with Video.js overrides
```

### Key Dependencies

- **video.js**: Video player library (v8)
- **videojs-markers**: Marker plugin for video.js

### Path Aliases

`@/*` maps to `./src/*` (configured in jsconfig.json)

## Video Player

The app uses Video.js with custom styling. When working with Video.js components:
- CSS Module global selectors (`:global()`) are used to style Video.js classes
- Video sources are served from `/videos/` in the public folder
