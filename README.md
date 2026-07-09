# M&S Commerce — E-Commerce Website

> A modern e-commerce website inspired by [Marks & Spencer](https://www.marksandspencer.com/), built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38bdf8?logo=tailwindcss)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Pages & Features](#pages--features)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Future Enhancements](#future-enhancements)

---

## Overview

This project is a front-end e-commerce storefront inspired by the design language and UX patterns of Marks & Spencer. It demonstrates:

- Component-based architecture with React
- Server-side rendering and static generation with Next.js App Router
- Responsive design with Tailwind CSS utility classes
- TypeScript for type safety
- Clean, accessible UI with an M&S-inspired navy/white/gold color scheme

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.2 | React framework with App Router, SSR/SSG, file-based routing |
| **React** | 19.x | UI component library |
| **TypeScript** | 5.x | Static type checking for JavaScript |
| **Tailwind CSS** | 4.x | Utility-first CSS framework for styling |
| **PostCSS** | — | CSS processing pipeline (used by Tailwind) |
| **ESLint** | — | Code linting and quality enforcement |
| **Node.js** | 18+ | JavaScript runtime |
| **npm** | — | Package manager |

### Why These Technologies?

- **Next.js** — Provides automatic code splitting, image optimization, file-based routing, and both static generation (SSG) and server-side rendering (SSR). The App Router (introduced in Next.js 13+) uses React Server Components for better performance.
- **TypeScript** — Catches bugs at compile time, provides IntelliSense/autocomplete, and makes the codebase self-documenting with interfaces.
- **Tailwind CSS** — No need to write separate CSS files. Styles are co-located with components using utility classes, making it fast to build responsive layouts.

---

## Project Structure

```
ms-commerce/
├── public/                    # Static assets (served at root URL)
│   └── images/               # Local placeholder SVG images
├── src/
│   ├── app/                  # Next.js App Router (pages & layouts)
│   │   ├── layout.tsx        # Root layout (wraps all pages with Header/Footer)
│   │   ├── page.tsx          # Homepage (/)
│   │   ├── globals.css       # Global styles & CSS custom properties
│   │   └── products/
│   │       ├── page.tsx      # Product listing page (/products)
│   │       └── [id]/
│   │           └── page.tsx  # Product detail page (/products/1, /products/2, etc.)
│   ├── components/           # Reusable UI components
│   │   ├── Header.tsx        # Site header with navigation, search, cart
│   │   ├── Footer.tsx        # Site footer with links, newsletter, socials
│   │   └── ProductCard.tsx   # Product card component (used in grids)
│   └── data/
│       └── products.ts       # Product & category mock data (acts as a database)
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration (if customized)
├── tsconfig.json             # TypeScript configuration
├── postcss.config.mjs        # PostCSS plugins (Tailwind)
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

---

## Pages & Features

### 1. Homepage (`/`)

**File:** `src/app/page.tsx`

| Section | Description |
|---|---|
| **Hero Banner** | Full-width navy section with headline, description, and CTA buttons ("Shop Now" / "View Sale"). Features a large product image. |
| **Promotional Strip** | Three-column bar showing free delivery, free returns, and Click & Collect. |
| **Shop by Category** | 6-column grid of category cards (Women, Men, Kids, Home, Beauty, Food & Wine). Each card links to the filtered product listing. |
| **Featured Products** | 4-column grid showing 8 product cards with images, ratings, prices, and badges. |
| **Brand Values** | Three-column section highlighting Quality, Sustainability, and Value. |

### 2. Product Listing (`/products`)

**File:** `src/app/products/page.tsx`

| Feature | Description |
|---|---|
| **URL Filtering** | Supports `?category=women` and `?badge=Sale` query parameters to filter products. |
| **Sidebar Filters** | Category links, price range checkboxes, and rating checkboxes. |
| **Sort Dropdown** | Options for Recommended, Price Low/High, Newest, Rating. |
| **Product Count** | Shows how many products match the current filter. |
| **Responsive Grid** | 2 columns on mobile, 3 on tablet, adapts to screen size. |
| **Breadcrumbs** | Navigation trail showing Home > Category > Current page. |

### 3. Product Detail (`/products/[id]`)

**File:** `src/app/products/[id]/page.tsx`

| Feature | Description |
|---|---|
| **Dynamic Routing** | `[id]` is a dynamic segment — `/products/1` shows product with id "1". |
| **Static Generation** | `generateStaticParams()` pre-builds all 12 product pages at build time. |
| **Product Image** | Large hero image with badge overlay. |
| **Star Ratings** | Visual 5-star rating with review count. |
| **Price Display** | Shows current price, original price (if on sale), and savings amount. |
| **Size Selector** | XS, S, M, L, XL buttons. |
| **Quantity Picker** | Increment/decrement counter. |
| **Add to Bag** | Primary CTA button + wishlist heart icon. |
| **Delivery Info** | Checkmarks showing free delivery, Click & Collect, and returns policy. |
| **Related Products** | Shows up to 4 products from the same category. |

---

## How It Works

### Routing (Next.js App Router)

Next.js uses **file-based routing**. Every `page.tsx` file inside `src/app/` becomes a route:

```
src/app/page.tsx           →  /
src/app/products/page.tsx  →  /products
src/app/products/[id]/page.tsx  →  /products/1, /products/2, etc.
```

The `[id]` folder name means it's a **dynamic route** — the `id` value is extracted from the URL and passed as a prop.

### Layout System

`src/app/layout.tsx` is the **root layout** that wraps every page. It includes:
- The `<Header />` component (shown on all pages)
- The `<Footer />` component (shown on all pages)
- Global font loading (Geist font from Google Fonts)

### Styling Approach

We use **Tailwind CSS utility classes** directly in JSX:

```tsx
<div className="max-w-7xl mx-auto px-4 py-8">
```

This means:
- `max-w-7xl` → max-width: 80rem (1280px)
- `mx-auto` → margin-left/right: auto (centers the container)
- `px-4` → padding-left/right: 1rem
- `py-8` → padding-top/bottom: 2rem

**Custom colors** are defined in `globals.css` using CSS custom properties:
```css
--navy: #0a2240;      /* Primary brand color */
--gold: #c9a96e;      /* Accent color */
--gray-light: #f5f5f5; /* Background sections */
```

These are registered in the `@theme inline` block so Tailwind recognizes them as `text-navy`, `bg-gold`, etc.

### Data Layer

Product and category data lives in `src/data/products.ts`. This file:
- Exports a `Product` TypeScript interface (type definition)
- Exports a `categories` array (6 categories with name, slug, and image URL)
- Exports a `products` array (12 products with full details)

In a real app, this would be replaced by API calls to a backend/database.

### Image Strategy

Images are loaded from **Unsplash** (free stock photography) using their URL-based resizing:
```
https://images.unsplash.com/photo-xxx?w=400&h=500&fit=crop
```

The `w`, `h`, and `fit` parameters tell Unsplash to resize and crop the image server-side, ensuring fast load times.

### Component Architecture

| Component | Type | Responsibility |
|---|---|---|
| `Header` | Client (`"use client"`) | Navigation, mobile menu toggle (needs `useState`) |
| `Footer` | Server | Static footer content, no interactivity needed |
| `ProductCard` | Server | Displays a product card with image, name, price, rating, badge |
| `ProductListingContent` | Client (`"use client"`) | Reads URL search params for filtering (needs `useSearchParams`) |

**Server vs Client Components:**
- **Server Components** (default) — Rendered on the server, no JavaScript sent to the browser. Better performance.
- **Client Components** (`"use client"`) — Required when using React hooks (`useState`, `useSearchParams`), event handlers, or browser APIs.

### Static Site Generation (SSG)

The product detail page uses `generateStaticParams()`:
```tsx
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}
```

This tells Next.js to **pre-render all 12 product pages at build time**, resulting in instant page loads (no server needed).

---

## Getting Started

### Prerequisites

- **Node.js** 18 or higher
- **npm** (comes with Node.js)
- **Git**

### Installation

```bash
# Clone the repository
git clone https://github.com/Aish-187/ms-commerce.git

# Navigate into the project
cd ms-commerce

# Install dependencies
npm install
```

### Development

```bash
# Start the development server (with hot reload)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The page auto-updates as you edit files — no need to refresh manually.

### Build for Production

```bash
# Create an optimized production build
npm run build

# Start the production server
npm start
```

### Available Scripts

| Script | Command | Description |
|---|---|---|
| `dev` | `npm run dev` | Start development server with hot reload |
| `build` | `npm run build` | Create optimized production build |
| `start` | `npm start` | Start production server (run `build` first) |
| `lint` | `npm run lint` | Run ESLint to check code quality |

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your `ms-commerce` repository
4. Click "Deploy" — that's it!

Vercel auto-detects Next.js and handles everything (building, CDN, SSL, etc.).

### Other Platforms

Works on any platform supporting Node.js:
- **Netlify** — Add `next` as the build command
- **Railway** / **Render** — Deploy as a Node.js app
- **Docker** — Use the official Next.js Dockerfile

---

## Future Enhancements

Features that can be added next:

| Feature | Difficulty | Description |
|---|---|---|
| Shopping Cart | Medium | Add/remove items, cart sidebar, localStorage persistence |
| Checkout Flow | Medium | Multi-step checkout with form validation |
| User Authentication | Medium | Login/signup with NextAuth.js or Clerk |
| Search Functionality | Easy | Full-text search across product names |
| Working Filters | Easy | Connect price/rating checkboxes to actual filtering logic |
| Backend API | Advanced | Replace mock data with a real database (Prisma + PostgreSQL) |
| Payment Integration | Advanced | Stripe or PayPal checkout |
| Wishlist | Easy | Save products to a wishlist with localStorage |
| Admin Dashboard | Advanced | Manage products, orders, and users |
| Email Notifications | Medium | Order confirmation, shipping updates |

---

## Color Palette

| Color | Hex | Usage |
|---|---|---|
| Navy | `#0a2240` | Primary brand color, header, buttons |
| Navy Light | `#1a3a5c` | Hover states, secondary elements |
| Gold | `#c9a96e` | Accents, star ratings, highlights |
| White | `#ffffff` | Backgrounds, text on dark |
| Gray Light | `#f5f5f5` | Section backgrounds |
| Gray Medium | `#e0e0e0` | Borders, dividers |
| Gray Dark | `#666666` | Secondary text |
| Success Green | `#2e7d32` | Checkmarks, positive indicators |
| Error Red | `#d32f2f` | Sale prices, badges |

---

## License

This is a personal/educational project. All product images are from [Unsplash](https://unsplash.com/) (free to use).

---

Built with ❤️ using Next.js, TypeScript & Tailwind CSS.

