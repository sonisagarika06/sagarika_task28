# ReactJS - React Router DOM Navigation

A React application built with Vite and `react-router-dom` providing seamless client-side navigation across **Home**, **Dashboard**, **Login**, and **Signup** routes.

## Routes & Features

- **`/` (Home):** Editorial blog feed with expandable articles (`READ MORE »`), profile card, popular posts list, and interactive tag filtering.
- **`/dashboard` (Dashboard):** Overview banner with live post/comment statistics, personalized user greeting when signed in, and a sidebar-first layout for exploring posts and tags.
- **`/login` (Login):** Centered login card with email/password validation, error alerts, quick switch link to Sign Up, and automatic redirect to `/dashboard`.
- **`/signup` (Signup):** Centered registration card with name/email/password validation, quick switch link to Login, and automatic redirect to `/dashboard`.
- **`*` (Not Found):** Friendly 404 fallback page with a link back to Home.

## Design & Enhancement Decisions

- **Nested Layout Route (`Outlet`):** Shared `Navbar` and `Footer` inside `Layout.jsx` using React Router's `<Outlet />` and `useOutletContext()` so navigation stays persistent without duplicating shell markup or prop drilling across pages.
- **Active Route Indicators (`NavLink`):** Used `<NavLink>` in the top navigation bar so users always have visual feedback for the currently active route (`Home`, `Dashboard`, `Login`, `Sign Up`).
- **Shared Reusable Feed (`BlogFeed`):** Unified the blog post list, expandable article cards (`BlogPostCard`), and interactive tag-filtering sidebar (`BlogSidebar`) into reusable components configured via `sidebarPosition` across `Home` and `Dashboard`, eliminating duplicated logic.
- **Local SVG Artwork:** Included lightweight SVG illustrations inside `src/assets/` so every post banner and profile image renders instantaneously without relying on external image hosts.
- **Programmatic Navigation (`useNavigate`):** Used `useNavigate()` on form submission in `Login` and `Signup` and on `Logout` to transition smoothly between authenticated views.

## Project Structure

```text
sagarika_task28/
├── .github/workflows/deploy.yml
├── index.html
├── package.json
├── vite.config.js
├── Readme.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   ├── hero-skate.svg
    │   ├── hero-woods.svg
    │   └── profile-desk.svg
    ├── components/
    │   ├── BlogFeed.jsx
    │   ├── BlogPostCard.jsx
    │   ├── BlogSidebar.jsx
    │   ├── Footer.jsx
    │   ├── Layout.jsx
    │   └── Navbar.jsx
    ├── data/
    │   └── blogData.js
    └── pages/
        ├── Dashboard.jsx
        ├── Home.jsx
        ├── Login.jsx
        ├── NotFound.jsx
        └── Signup.jsx
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

## Getting Started

1. Navigate to the project folder:
   ```bash
   cd sagarika_task28
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

## Build for Production

```bash
npm run build
```

The production-ready static files are generated inside `dist/` and can be deployed to GitHub Pages, Netlify, or Vercel.
