# StoreScope Frontend

This frontend is the customer-facing web application for **StoreScope**, a store rating platform built with **React 19**, **TypeScript**, **Vite**, **React Router**, **Axios**, and **Tailwind CSS v4**.

It provides a role-based experience for:

- `USER` accounts who browse stores and submit ratings
- `STORE_OWNER` accounts who create and manage their own stores
- `ADMIN` accounts who monitor platform stats and manage users

## Website Overview

The frontend is designed as a soft, clean dashboard-style website with:

- a public landing page
- authentication flows for login, signup, and admin creation
- separate dashboards for user, store owner, and admin roles
- store detail and rating submission pages
- persistent auth state in local storage
- automatic logout after 10 minutes of inactivity

Branding in the UI uses a calm neutral palette with green-beige surfaces and rounded cards. Global styling lives in `src/index.css`.

## Tech Stack

- `React 19`
- `TypeScript`
- `Vite`
- `React Router DOM`
- `Axios`
- `Tailwind CSS v4`

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the app in the browser using the Vite URL shown in the terminal.

## Build Commands

```bash
npm run build
npm run preview
npm run lint
```

## Environment Variable

The frontend reads the backend base URL from:

```env
VITE_API_BASE_URL=http://localhost:3000
```

If this variable is not set, the frontend defaults to:

```env
http://localhost:3000
```

This is defined in `src/constants/api.ts`.

## Routing Structure

The app routing is defined in `src/App.tsx`.

### Public routes

- `/` - Landing page
- `/login` - Login page
- `/signup` - User or store-owner registration page
- `/admin/create` - Admin account creation page

### Authenticated or role-sensitive routes

- `/dashboard/user` - User dashboard
- `/dashboard/store-owner` - Store owner dashboard
- `/dashboard/admin` - Admin dashboard
- `/stores/create` - Create store page for store owners
- `/stores/:storeId` - Store details and rating page
- `/ratings` - User’s previously rated stores

## Main Website Pages

### 1. Landing Page

File:

- `src/pages/HomePage.tsx`
- `src/components/landing/HeroSection.tsx`

Purpose:

- introduces the StoreScope platform
- promotes store discovery and trust-based shopping
- redirects authenticated users directly to their dashboard based on role

Visible UI:

- brand header with navigation
- hero headline and marketing copy
- two CTA buttons
- visual showcase card for a top-rated store

Important note:

- the hero buttons are currently visual only and do not trigger navigation

### 2. Navbar

File:

- `src/components/landing/Navbar.tsx`

Purpose:

- provides global navigation
- shows search input
- shows auth actions or user menu depending on login state

Behavior:

- unauthenticated users see `Log In` and `Sign Up`
- authenticated users see `Logout` and a profile dropdown
- `USER` role gets a dropdown link to `/ratings`
- search bar is shared across dashboards
- mobile layout moves search below the top row

### 3. Login and Signup

Files:

- `src/pages/AuthPage.tsx`
- `src/components/auth/AuthSection.tsx`
- `src/components/auth/LoginForm.tsx`
- `src/components/auth/SignupForm.tsx`

Purpose:

- handle sign-in for all roles
- allow registration for `USER` and `STORE_OWNER`

Behavior:

- login requires email, password, and role
- signup collects name, email, address, password, and role
- successful auth updates the app’s auth state
- auth state is stored in browser local storage under `storescope-auth`

### 4. Admin Create Page

Files:

- `src/pages/AdminCreatePage.tsx`
- `src/components/auth/AdminCreateForm.tsx`

Purpose:

- creates an `ADMIN` account through a dedicated screen

Behavior:

- submits admin creation data to the backend
- on success, it signs the new admin into the app

## Role-Based Dashboards

The main role switch happens in `src/pages/DashboardPage.tsx`.

### USER Dashboard

Primary files:

- `src/pages/DashboardPage.tsx`
- `src/components/dashboard/user/UserDashboardSection.tsx`
- `src/components/store/StoreCard.tsx`

Purpose:

- lets normal users browse stores and open store details

Behavior:

- fetches store list using the signed-in user ID
- sorts stores by:
  average rating descending
  total ratings descending
  store name ascending
- applies shared navbar search across:
  store name
  address
  email
- displays stores as cards
- opens store detail page for rating or review updates

Store card shows:

- store name
- average rating
- rounded star display
- total number of ratings
- address
- details link

### STORE_OWNER Dashboard

Primary files:

- `src/pages/DashboardPage.tsx`
- `src/components/dashboard/owner/OwnerDashboardSection.tsx`
- `src/components/store/StoreForm.tsx`

Purpose:

- allows a store owner to manage only their own stores

Behavior:

- fetches owner-specific stores from `/stores/owner/dashboard`
- shows rating summary for each owned store
- allows create, update, and delete actions

Features:

- create a new store
- edit name, email, and address
- delete a store
- see average rating and rating count per store

### ADMIN Dashboard

Primary files:

- `src/components/dashboard/admin/AdminDashboardSection.tsx`
- `src/components/dashboard/admin/useAdminDashboard.ts`

Purpose:

- gives admins platform-wide control over users, stores, and platform statistics

Sections inside admin dashboard:

#### Admin overview

Displays:

- total users
- total stores
- total submitted ratings
- signed-in admin identity

#### Create account section

Allows admin to create:

- `USER`
- `STORE_OWNER`

Form fields:

- name
- email
- address
- password
- role

#### Store listing section

Shows all stores in a table with:

- name
- email
- address
- average rating

Shared search bar filters this section by:

- name
- email
- address
- average rating text

#### User management section

Shows all users in a table with:

- name
- email
- address
- role
- actions

Features:

- filter users by role
- search users by name, email, address, or role
- edit user details
- update user role
- delete users

Important rule:

- the currently signed-in admin cannot delete their own account from the dashboard

## Store Detail Page

File:

- `src/pages/StoreDetailPage.tsx`

Purpose:

- displays detailed information for a single store
- allows `USER` accounts to submit or update ratings

Visible content:

- store name
- email
- address
- average rating
- total ratings

Rating behavior:

- user selects a score from 1 to 5
- if user has already rated the store, the app updates the existing rating
- otherwise it creates a new rating

Feedback behavior:

- free-text feedback textarea is available
- feedback is saved only in browser local storage
- feedback is not sent to the backend in the current implementation

Important note:

- only `USER` accounts can submit ratings

## Ratings Page

File:

- `src/pages/RatingsPage.tsx`

Purpose:

- gives a signed-in user a view of stores they have already rated

Behavior:

- loads all stores visible to the user
- filters only stores where `userSubmittedRating` exists
- shows user rating, average rating, total ratings, and quick links

This page is only useful for the `USER` role.

## Auth Persistence and Session Handling

Files:

- `src/App.tsx`

Behavior:

- auth state is stored in local storage using the key `storescope-auth`
- state is restored on page refresh
- user is automatically logged out after `10 minutes` of inactivity
- activity resets on:
  mouse move
  mouse down
  key down
  scroll
  touch start

On idle timeout:

- auth state is cleared
- search state is cleared
- user is redirected to `/` if they are on another page

## API Integration

The frontend uses Axios service modules.

### Auth API

File:

- `src/service/authApi.ts`

Endpoints used:

- `POST /auth/login`
- `POST /auth/register`
- `POST /users` for admin creation and managed user creation

### Store API

File:

- `src/service/storeApi.ts`

Endpoints used:

- `POST /stores`
- `GET /stores`
- `GET /stores/:storeId`
- `PATCH /stores/:storeId`
- `DELETE /stores/:storeId`
- `GET /stores/owner/dashboard`
- `POST /ratings`
- `PATCH /ratings/:storeId`

### Admin API

File:

- `src/service/adminApi.ts`

Endpoints used:

- `GET /admin/dashboard`
- `GET /users`
- `GET /users/:userId`
- `PATCH /users/:userId`
- `DELETE /users/:userId`

## Data Handling Notes

The frontend is written to tolerate slightly different backend response shapes.

Examples:

- store lists may come as `items`, `stores`, `rows`, or `data`
- single store payload may come directly or inside `store`
- paginated data may include `meta.total`

This normalization logic is implemented in:

- `src/service/storeApi.ts`
- `src/service/adminApi.ts`

## Folder Structure

```text
frontend/
  src/
    components/
      auth/
      dashboard/
        admin/
        owner/
        shared/
        user/
      landing/
      store/
    constants/
    pages/
    service/
    types/
    App.tsx
    main.tsx
    index.css
```

## Important Files

- `src/App.tsx` - app shell, route setup, auth persistence, idle logout
- `src/main.tsx` - React root and router wrapper
- `src/index.css` - global theme variables and base styling
- `src/pages/*` - route-level screens
- `src/service/*` - backend integration layer
- `src/types/*` - shared TypeScript models

## Current Functional Summary

What works in the current frontend:

- public landing page
- login and signup
- admin account creation
- local auth persistence
- automatic idle logout
- user dashboard with store browsing and search
- user rating submission and rating updates
- user ratings history page
- store owner create, update, and delete store flows
- admin stats overview
- admin create user and store-owner accounts
- admin edit and delete users
- admin store and user filtering

## Current Limitations

- hero CTA buttons on the landing page are not wired to navigation yet
- feedback entered on the store detail page is stored locally only
- no explicit protected-route wrapper is used; pages rely on role checks inside components
- the ratings star character appears mis-encoded in some source files and may need cleanup

## Design Style

The frontend uses:

- large rounded cards
- muted natural colors
- soft borders and shadows
- dashboard layouts with table and card sections
- responsive layouts for mobile and desktop

This gives the website a calm product/dashboard feel rather than a loud e-commerce interface.

## Summary

This frontend is a complete role-based web interface for a store rating platform. It supports public discovery, user authentication, store browsing, rating submission, store-owner CRUD operations, and admin-level user management, all within a responsive React and Tailwind codebase.
