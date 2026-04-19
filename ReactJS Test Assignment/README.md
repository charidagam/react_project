# ReactJS E-Commerce App

## Setup Instructions
1. Ensure Node.js (v18+) is installed.
2. Clone/open the project in `d:/ReactJS Test Assignment`.
3. Run `npm install` to install dependencies (react-redux fixed to ^9.1.2).
4. Start dev server: `npm run dev` (opens http://localhost:5173).
5. Edit `npm run lint` for code quality.
6. Build for production: `npm run build`.

Note: On Windows PowerShell, if npm scripts fail due to execution policy, use `cmd /c npm run dev`.

## Tech Stack
- **React 18** with Vite 5 (fast bundler).
- **Redux Toolkit 2** + react-redux 9 (state management for products).
- **React Router 6** (routing for listing/details).
- **Styled Components 6** (CSS-in-JS styling).
- **JSX files** (.jsx extension for proper Vite parsing).
- ESLint for linting.

## Assumptions Made
- E-commerce app for clothing products (listing, details, search/filter via components).
- Products data in `src/store/productsSlice.js` (assumed mock/API).
- Global styles in `src/styles/GlobalStyle.js`.
- Fixed npm version conflict and JSX extension issues for Vite compatibility.
- Dev server auto-handles port conflicts (e.g., 5174).

App ready—test product navigation and Redux state!
