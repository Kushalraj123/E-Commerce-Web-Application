# 🛍️ Lumina — Premium Modern E-Commerce Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.6-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Prisma](https://img.shields.io/badge/Prisma-6.2.1-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.38.0-black?style=for-the-badge&logo=framer&logoColor=white)
![License: ISC](https://img.shields.io/badge/License-ISC-green.svg?style=for-the-badge)

<p align="center">
  <b>A full-stack, state-of-the-art e-commerce web application featuring high-performance product browsing across 17+ categories, role-based authentication, real-time cart state management, orders pipeline, and an administrative control panel.</b>
</p>

[Explore Features](#-key-features) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [Database Architecture](#-database-schema) • [API Reference](#-api-routes)

</div>

---

## 🌟 Overview

**Lumina** redefines online shopping by combining modern luxury aesthetics, fluid micro-interactions, and a robust server-side architecture. Built on **Next.js App Router** and powered by **Prisma ORM**, Lumina delivers sub-second navigation, dynamic search and filtering across thousands of catalog items, and a seamless end-to-end checkout and order-tracking lifecycle.

---

## ✨ Key Features

### 🛍️ Storefront & Customer Experience
- **Dynamic Multi-Category Catalog**: Browse over 17 distinct product categories (Electronics, Laptops, Gaming, Fashion, Home Office, Jewelry, Audio, and more) with 4,000+ seeded mock items.
- **Interactive Shopping Cart**: Client-side reactive cart state with persistent `localStorage` synchronization and real-time subtotal calculation.
- **Fluid Micro-Interactions**: Smooth entrance, hover, and page transitions powered by `framer-motion`.
- **Order Lifecycle Tracking**: Full visibility into order statuses (`PENDING`, `SHIPPED`, `DELIVERED`, `CANCELLED`) with itemized receipts and order history.
- **Glassmorphic Modern UI**: Custom dark-mode themed styling with glowing gradients, backdrop filters, and responsive mobile-first layouts.

### 🔐 Authentication & Security
- **Role-Based Access Control (RBAC)**: Distinct permissions for standard `USER` accounts and privileged `ADMIN` managers.
- **Password Encryption**: Industry-standard cryptographic hashing using `bcryptjs`.
- **Protected Routing & Session Handling**: Secure API endpoints and gated administration interfaces.

### ⚡ Admin Management Suite
- **Inventory & Product CRUD**: Real-time interface for adding, updating pricing/stock, and removing products.
- **Order Management**: Monitor storewide orders, update fulfillment statuses, and inspect buyer order items.
- **Store Metrics Overview**: Track product counts, user growth, and active transaction volumes.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | [Next.js 16 (App Router)](https://nextjs.org/) + [React 19](https://react.dev/) |
| **Styling & UI** | Vanilla CSS Design System + [Lucide Icons](https://lucide.dev/) |
| **Animations** | [Framer Motion 12](https://www.framer.com/motion/) |
| **Backend & API** | Next.js API Routes (Serverless Handlers) |
| **Database & ORM** | [Prisma ORM 6](https://www.prisma.io/) + [SQLite](https://www.sqlite.org/) |
| **Authentication & Cryptography** | [bcryptjs](https://www.npmjs.com/package/bcryptjs) |

---

## 📁 Repository Structure

```text
E-Commerce-Web-Application/
├── prisma/
│   ├── dev.db                 # Local SQLite database instance
│   ├── schema.prisma          # Prisma schema models (User, Product, Order, OrderItem)
│   └── seed.js                # Database seeder (4,000+ products across 17 categories)
├── public/                    # Static assets & public media
├── src/
│   ├── app/
│   │   ├── about/             # About Lumina page
│   │   ├── admin/             # Administrator dashboard & management panels
│   │   ├── api/
│   │   │   ├── admin/         # Admin metrics & product management APIs
│   │   │   ├── auth/          # Login, registration & credential verification
│   │   │   ├── orders/        # Order creation, listing & status updates
│   │   │   ├── products/      # Catalog querying & filtering endpoints
│   │   │   └── user/          # Profile & customer settings
│   │   ├── cart/              # Shopping cart & checkout flow
│   │   ├── forgot-password/   # Password reset request screen
│   │   ├── login/             # Customer & Admin authentication screen
│   │   ├── products/          # Paginated product exploration & search
│   │   ├── profile/           # User dashboard & past order history
│   │   ├── register/          # Account creation interface
│   │   ├── globals.css        # Global design tokens, gradients & reset rules
│   │   ├── layout.js          # Root navigation bar, footer & CartProvider wrapper
│   │   └── page.js            # Landing hero, featured products & value propositions
│   ├── components/
│   │   └── CartContext.js     # React Context for global cart state & persistence
│   ├── lib/                   # Database client instances & helper utilities
│   └── styles/                # Modular stylesheet definitions
├── next.config.js             # Next.js configuration (Remote Unsplash image domains)
└── package.json               # Dependencies & build scripts
```

---

## 🗄️ Database Schema

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER {
        string id PK
        string name
        string email UK
        string password
        string role
        datetime createdAt
        datetime updatedAt
    }
    PRODUCT ||--o{ ORDER_ITEM : contained_in
    PRODUCT {
        string id PK
        string name
        string description
        float price
        string image
        string category
        int stock
        datetime createdAt
        datetime updatedAt
    }
    ORDER ||--|{ ORDER_ITEM : contains
    ORDER {
        string id PK
        string userId FK
        float total
        string status
        datetime createdAt
        datetime updatedAt
    }
    ORDER_ITEM {
        string id PK
        string orderId FK
        string productId FK
        int quantity
        float price
    }
```

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: v18.17.0 or higher
- **npm** or **pnpm** / **yarn**

### 2. Clone the Repository
```bash
git clone https://github.com/Kushalraj123/E-Commerce-Web-Application.git
cd E-Commerce-Web-Application
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Setup Database & Seed Data
Generate the Prisma Client, push the schema to SQLite, and execute the automated seed script:
```bash
npx prisma generate
npx prisma db push
npm run prisma:seed # or: node prisma/seed.js
```

### 5. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🔌 API Routes

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/login` | `POST` | Authenticate user & verify password hash |
| `/api/auth/register` | `POST` | Create new customer account with role assignment |
| `/api/products` | `GET` | Fetch catalog products with pagination & category filters |
| `/api/products/[id]` | `GET` | Retrieve detailed product specifications |
| `/api/orders` | `GET`, `POST` | Fetch user orders or place a new checkout order |
| `/api/admin/products` | `POST`, `PUT`, `DELETE` | Admin endpoints to manage store catalog inventory |
| `/api/admin/orders` | `GET`, `PATCH` | Update fulfillment state of customer orders |

---

## 💻 Available Scripts

- `npm run dev`: Starts the Next.js development server with hot reloading.
- `npm run build`: Compiles and optimizes the application for production deployment.
- `npm run start`: Runs the optimized Next.js production server.
- `npm run lint`: Runs ESLint code quality checks.

---

## 📜 License

This project is licensed under the [ISC License](LICENSE).
