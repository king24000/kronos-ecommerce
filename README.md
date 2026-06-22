# 🕰️ CHRÔNO — Premium Watches E-Commerce

CHRÔNO is a state-of-the-art, premium e-commerce platform dedicated to luxury, heritage, and modern timepieces. Designed with a sleek, minimalist aesthetic and dark mode interfaces, CHRÔNO showcases a highly responsive and premium shopping experience from world-class watch brands (such as Rolex, Omega, TAG Heuer, Seiko, Tissot, and Casio).

---

## ✨ Features

- **🛍️ Complete E-Commerce Cycle**: Dynamic home page, product catalog, detailed single-product views with technical specifications, shopping cart management, and seamless checkout.
- **🔐 Secure Role-Based Authentication**: Built-in authentication powered by **Next-Auth** using Credentials provider and password hashing. Supports **USER** and **ADMIN** roles.
- **🛒 Persistent Shopping Cart**: Utilizes **Zustand** for lightweight and high-performance state management to ensure persistence across sessions.
- **⚡ Next.js 14 App Router**: Implements the modern Next.js architecture with React Server Components (RSC) for maximum speed, SEO optimization, and smooth client transitions.
- **🎨 Glassmorphism & Gold Accent UI**: Beautifully designed responsive web layouts with TailwindCSS, complete with gold gradients, luxury-themed dark mode components, and micro-animations.
- **🗃️ Robust Database Schema**: Backed by **Prisma ORM** with structured relations for Users, Products, Categories, Brands, Orders, and Order Items.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Database ORM**: [Prisma](https://www.prisma.io/)
- **Database**: SQLite (Highly portable and zero configuration required)
- **Authentication**: [Next-Auth (v4)](https://next-auth.js.org/)
- **State Management**: [Zustand](https://zustand.docs.pmnd.rs/)
- **Styling**: TailwindCSS, PostCSS, Autoprefixer
- **Icons**: Lucide React
- **Language**: TypeScript

---

## 📂 Project Structure

```text
kronos-ecommerce/
├── prisma/                 # Database schema and seed configuration
│   ├── schema.prisma       # Prisma DB schema definition (SQLite)
│   ├── seed.js             # Pre-configured seed data (watches, brands, users)
│   └── dev.db              # Local SQLite database file (generated)
├── src/
│   ├── app/                # Next.js App Router folders
│   │   ├── (customer)/     # Customer routes (home, products, cart, checkout, login, register, account)
│   │   ├── admin/          # Admin routes & dashboards
│   │   ├── api/            # API endpoints (Auth handler, orders, and products)
│   │   ├── globals.css     # Global styles & premium design tokens
│   │   └── layout.tsx      # Main application layout & providers
│   ├── components/         # Reusable React components
│   │   ├── ui/             # Core UI atomic components (Button, Input, Badge, etc.)
│   │   ├── shop/           # E-commerce specific components (ProductCard, Specs, etc.)
│   │   ├── cart/           # Cart overlay and items list
│   │   └── layout/         # Navigation bars & Footer
│   ├── lib/                # Utility modules & helper functions
│   │   ├── auth.ts         # Next-Auth configuration & callbacks
│   │   ├── cart-store.ts   # Zustand store for shopping cart state
│   │   ├── prisma.ts       # Singleton instance of Prisma Client
│   │   └── types.ts        # Shared TypeScript interfaces
├── tailwind.config.ts      # Tailwind configuration with gold & custom luxury palettes
└── package.json            # Scripts and project dependencies
```

---

## 🚀 Getting Started

Follow these instructions to set up and run CHRÔNO on your local machine:

### 1. Prerequisites

- Make sure you have **Node.js** (v18 or higher) installed.

### 2. Installation

Clone the repository or navigate to the directory:
```bash
npm install
```

### 3. Environment Variables Setup

Create a `.env` file in the root directory (an example is already provided in the folder) and ensure it has:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-super-secret-random-key"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Database Setup & Seeding

Run the automatic schema push and seed script:
```bash
npm run db:setup
```
This single command runs:
1. `prisma db push` to generate the local SQLite database.
2. `node prisma/seed.js` to seed the database with premium watches, categories, brands, and sample users.

### 5. Running the Dev Server

Start the local Next.js development server:
```bash
npm run dev
```

Open your browser and visit: **[http://localhost:3000](http://localhost:3000)**

---

## 🔑 Demo Credentials

To make testing easier, the database is seeded with two ready-to-use accounts:

### 👤 Demo Customer (USER Role)
- **Email**: `demo@kronos.com`
- **Password**: `user123`
- *Action*: Browse watches, add to cart, customize specifications, and place dummy orders.

### 👑 Admin Administrator (ADMIN Role)
- **Email**: `admin@kronos.com`
- **Password**: `admin123`
- *Action*: Access the admin dash panel, view orders, manage products, and overview store analytics.

---

## 📜 Development Scripts

Here are the commands configured in `package.json`:

- `npm run dev` — Starts Next.js development server on `http://localhost:3000`
- `npm run build` — Compiles the production application bundle
- `npm run start` — Runs the compiled production build
- `npm run lint` — Runs ESLint checks
- `npm run db:setup` — Pushes database models & seeds demo data
- `npm run db:push` — Syncs local schema changes to SQLite without migrations
- `npm run db:seed` — Runs the seed script to reset/populate sample data
