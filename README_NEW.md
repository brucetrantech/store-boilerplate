# Pharmacist Store Boilerplate

A modern, production-ready React application boilerplate built with React Router v7, TailwindCSS, Shadcn UI, Zustand, and TypeScript.

## 🚀 Features

- ⚡️ **React Router v7** - File-based routing with layouts
- 🎨 **TailwindCSS + Shadcn UI** - Beautiful, accessible components
- 🌓 **Theme System** - Light/Dark/System mode with persistence
- 📦 **Zustand** - Lightweight state management
- 🔌 **Axios** - HTTP client with interceptors
- 📚 **Storybook** - Component development & documentation
- 🧪 **Jest + RTL** - Comprehensive testing setup
- 📱 **Responsive** - Mobile-first design
- 🔒 **TypeScript** - Type-safe development
- 🎯 **Absolute Imports** - Clean import paths with `@/`

## 📋 Prerequisites

- Node.js 18+ or Bun
- Git

## 🛠️ Installation

```bash
# Install dependencies
bun install

# Copy environment variables
cp .env.example .env

# Start development server
bun run dev
```

## 📦 Available Scripts

```bash
# Development
bun run dev              # Start dev server (http://localhost:5173)

# Build
bun run build            # Build for production
bun run start            # Start production server

# Testing
bun run test             # Run tests
bun run test:watch       # Run tests in watch mode
bun run test:coverage    # Generate coverage report

# Storybook
bun run storybook        # Start Storybook (http://localhost:6006)
bun run build-storybook  # Build Storybook for deployment

# Type Checking
bun run typecheck        # Run TypeScript compiler
```

## 📁 Project Structure

```
store-boilerplate/
├── app/                          # React Router app folder
│   ├── root.tsx                  # Root layout with ThemeProvider
│   └── routes.ts                 # Route configuration
├── src/
│   ├── components/
│   │   ├── layout/              # Layout components
│   │   ├── product/             # Product components
│   │   └── ui/                  # Shadcn UI components
│   ├── layouts/                 # Route layouts
│   ├── lib/                     # Utilities & API client
│   ├── providers/               # React context providers
│   ├── routes/                  # Route components
│   │   ├── public/              # Public routes
│   │   ├── user/                # User routes
│   │   └── dashboard/           # Dashboard routes
│   ├── store/                   # Zustand stores
│   ├── types/                   # TypeScript types
│   └── index.css                # Global styles
├── .storybook/                  # Storybook configuration
├── jest.config.js               # Jest configuration
├── tailwind.config.js           # Tailwind configuration
└── tsconfig.json                # TypeScript configuration
```

## 🎨 Theme System

The app includes a comprehensive theme system with three modes:

- **Light** - Light color scheme
- **Dark** - Dark color scheme  
- **System** - Follows OS preference

Theme preferences are persisted to localStorage.

```tsx
import { useTheme } from '@/providers/ThemeProvider';

function MyComponent() {
  const { theme, setTheme, actualTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme('dark')}>
      Switch to Dark Mode
    </button>
  );
}
```

## 📡 API Client

The Axios client includes automatic token injection and error handling:

```tsx
import { api } from '@/lib/api/axios';

// GET request
const products = await api.get<Product[]>('/products');

// POST request
const newProduct = await api.post<Product>('/products', data);
```

## 🗄️ State Management

Three Zustand stores are configured:

### Auth Store
```tsx
import { useAuthStore } from '@/store/useAuthStore';

const { token, user, isAuthenticated, setToken, logout } = useAuthStore();
```

### UI Store
```tsx
import { useUIStore } from '@/store/useUIStore';

const { sidebarOpen, toggleSidebar } = useUIStore();
```

### Product Store
```tsx
import { useProductStore } from '@/store/useProductStore';

const { products, loading, error, fetchProducts } = useProductStore();
```

## 🧪 Testing

Run tests with:
```bash
bun run test              # Run once
bun run test:watch        # Watch mode
bun run test:coverage     # With coverage
```

## 📖 Storybook

Component stories are available for Button, Card, and ProductCard.

Run Storybook with:
```bash
bun run storybook
```

## 🛣️ Routing

### Public Routes
- `/` - Home
- `/products` - Product list
- `/products/:id` - Product detail
- `/news` - News list
- `/news/:slug` - News detail
- `/signin` - Sign in
- `/signup` - Sign up

### User Routes
- `/user/profile` - User profile
- `/user/profile/products` - User's products
- `/user/profile/settings` - Settings
- `/user/profile/connection` - Connections

### Dashboard Routes
- `/dashboard` - Dashboard overview
- `/dashboard/products` - Product management
- `/dashboard/users` - User management
- `/dashboard/orders` - Order management
- `/dashboard/transactions` - Transactions
- `/dashboard/payments` - Payments
- `/dashboard/invoices` - Invoices

## 🔐 Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## 📝 TypeScript

Full TypeScript support with types defined in `src/types/`:

- User, Product, Order, Transaction
- Post, Advertise, Account

## 🚢 Deployment

Build for production:

```bash
bun run build
```

Deploy the `build/` directory to any Node.js hosting platform.

## 📄 License

MIT License

## 🙏 Acknowledgments

- React Router, TailwindCSS, Shadcn UI
- Zustand, Axios, Storybook, Jest
