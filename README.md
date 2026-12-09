# Tarkhineh Frontend

Tarkhineh is a responsive multi-branch restaurant ordering platform built with Next.js. Users can browse menus, search and filter products, select a branch, manage their cart, complete checkout, and track their orders.

<div align="center">
  <img
    src="./screenshot.png"
    alt="Tarkhineh home page"
    width="100%"
  />
</div>

## Features

### Customer Features

- Browse categorized restaurant menus
- Search, sort, and filter products
- View product details
- Select a restaurant branch
- Add, remove, and update cart items
- Choose courier delivery or in-person pickup
- Manage delivery addresses
- Apply discount codes
- Complete online or in-person checkout
- Track order status
- Phone-based OTP authentication
- Manage profile information
- Manage favorite products
- Responsive About, Contact, FAQ, Terms, and Privacy pages
- Dynamic SEO metadata

### Admin Features

- Admin dashboard overview
- Manage products
- Manage categories
- Manage restaurant branches
- Manage coupons
- Manage users
- Manage orders and order statuses
- Search and pagination for products
- Loading and skeleton states
- Role-based access control

## Tech Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS
- TanStack React Query
- TanStack React Table
- React Hook Form
- Yup
- Axios
- shadcn/ui and Radix UI
- date-fns and date-fns-jalali
- Embla Carousel
- Sonner

## Project Structure

```text
src/
├── app/          # Routes and layouts
├── components/   # Shared UI and feature components
├── contexts/     # Global client-side state
├── hooks/        # Reusable React hooks
├── services/     # API service functions
├── types/        # Shared TypeScript types
├── constants/    # Application constants
└── lib/          # Utility functions
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Before starting the application, create `.env.development.local` based on
`.env.example` and configure the API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:5050/api
```

The frontend requires the project API to be running and accessible through this URL.

## Related Repositories

- [Tarkhineh Frontend](https://github.com/HadiKia/tarkhineh)
- [Tarkhineh Backend](https://github.com/HadiKia/tarkhineh-backend)
