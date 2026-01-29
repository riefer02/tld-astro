# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

The Lewd Dudes band website built with Astro 5.x, React, and Tailwind CSS v4. Single-page static site deployed to Netlify.

## Commands

```bash
pnpm dev      # Start dev server at localhost:4321
pnpm build    # Build production site to ./dist/
pnpm preview  # Preview production build locally
```

No test suite is configured.

## Architecture

### Component Types
- **Astro components (.astro)**: Server-rendered, static HTML
- **React components (.tsx)**: Interactive components using `client:load` directive (e.g., MobileNav)

### Directory Structure
- `src/pages/index.astro` - Single page route
- `src/layouts/Layout.astro` - HTML wrapper with SEO, JSON-LD schema, Open Graph tags
- `src/components/sections/` - Content section components (Biography, PressSection, SocialLinks)
- `src/components/embeds/` - Media embeds (YouTubeEmbed, SpotifyPlayer)
- `src/components/ui/` - shadcn/ui-style primitives (button, sheet)
- `src/lib/data/` - All content data as TypeScript files
- `src/styles/global.css` - Tailwind theme, custom fonts, CSS variables

### Data Management
Content is stored as typed TypeScript exports in `src/lib/data/`:
- `biography.ts` - Band bio paragraphs
- `videos.ts` - YouTube video metadata
- `playlists.ts` - Spotify album/playlist IDs
- `social-media.ts` - Social media links
- `press.ts` - Press articles and resources
- `navigation.ts` - Mobile nav items

### Styling
- Tailwind CSS v4 with custom theme variables in `global.css`
- Brand colors: green `#51dd97`, black `#343434`
- Custom fonts: Chelsea Market, Rubik, MuseoModerno (loaded from `/public/fonts/`)
- Dark mode support via `.dark` class and CSS variables

### Path Aliases
`@/*` maps to `./src/*` (configured in tsconfig.json and components.json)

## Key Patterns

- UI components use class-variance-authority (CVA) for variants
- Radix UI primitives power accessible interactive components
- Image optimization via Astro Image component with WebP conversion
- JSON-LD MusicGroup schema in Layout.astro for SEO
