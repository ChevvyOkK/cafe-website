# Brew & Co — Production Cafe SPA

European specialty coffee brand website with auth, ordering, reservations, and loyalty — built with React 19, TypeScript, Vite, Tailwind CSS 4, and Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Features

### Core
- Cinematic hero with time-based greeting and a live aggregate-rating badge
- 12-item menu with filters, tags, calorie info, customization drawer, cart & checkout
- About, process timeline, testimonials, events & workshops, blog, subscription tiers, gift cards
- Coffee matcher quiz with wishlist (localStorage)
- Dark Leaflet map with 3 Paris locations, contact form, live open/closed badge

### Auth (localStorage)
- Register / sign in modal with password strength
- Profile page (`/profile`) — overview, orders, preferences, loyalty rewards
- Avatar upload, tier badges, points redemption

### Commerce
- Cart sidebar with dine-in / takeaway / delivery, delivery-zone check & fee
- Checkout flow → order tracking (`/order/:orderId`) with auto-advancing stages
- Post-delivery star ratings feed a live per-item aggregate rating
- Loyalty points on orders (+50), reservations (+25), reviews (+10), event RSVPs (+15)

### Reservations & Events
- Multi-step booking modal with location picker, time slots & calendar export
- Events & Workshops section with RSVP flow
- Manage bookings in profile

### UX polish
- Search menu, dark/light mode, notifications, keyboard shortcuts (`?`, `/`, `M`, `B`)
- Wait time widget, ambient sound player (Web Audio), cookie consent
- 404 page, error boundary, OpenGraph/Twitter meta + JSON-LD LocalBusiness schema
- PWA manifest + service worker

## Stack

React · TypeScript · Vite · Tailwind CSS 4 · Framer Motion · Lenis · React Router · React Leaflet

## Data

All persistence is simulated via `localStorage` (users, cart, orders, reservations, notifications, wishlist).
