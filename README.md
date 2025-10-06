# Destination Search (React + Vite)

A small responsive React app (Vite) that lets users search destinations. Includes a flexible, full-width UI with responsive cards and image wrapping.

## Features
- Fast development using Vite + React
- Responsive, full-width layout with fluid grid and wrapping images
- Simple search input that filters destination items
- Lazy-loaded images and accessible markup

## Prerequisites
- Node.js 16+ (recommended)
- npm or yarn

## Quick start
1. Install dependencies
   - npm: npm install
   - yarn: yarn

2. Run the dev server
   - npm: npm run dev
   - yarn: yarn dev
   The app will be available at http://localhost:5173 (or the port printed by Vite).

3. Build for production
   - npm: npm run build
   - yarn: yarn build

4. Preview production build
   - npm: npm run preview
   - yarn: yarn preview

## Project structure (important files)
- src/components/DestinationSearch/
  - index.jsx — main component (imports styles.css)
  - index.js  — re-export to support .js imports
  - styles.css — responsive, full-width styles
- src/components/DestinationItem/
  - index.jsx — renders destination cards, uses classes targeted by styles.css
- vite.config.js — Vite config with React plugin

## Styling notes
- The search UI uses fluid horizontal padding (vw) to remain full-width and comfortable on large screens.
- Destination list uses CSS grid (auto-fill/minmax) for fluid columns.
- Cards use flex-wrap so images move above text on narrow screens. Images are lazy-loaded.

## Contributing
- Keep changes small and focused.
- Follow existing CSS class names when modifying components to preserve styling.
- Run the dev server and test responsive behavior before opening PR.

## License
MIT
