// API Endpoints
export const endpoints = {
  // Auth
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    me: '/auth/me',
  },

  // Users
  users: {
    list: '/users',
    detail: (id: string) => `/users/${id}`,
    create: '/users',
    update: (id: string) => `/users/${id}`,
    delete: (id: string) => `/users/${id}`,
  },

  // Products
  products: {
    list: '/products',
    detail: (id: string) => `/products/${id}`,
    create: '/products',
    update: (id: string) => `/products/${id}`,
    delete: (id: string) => `/products/${id}`,
    search: '/products/search',
  },

  // Orders
  orders: {
    list: '/orders',
    detail: (id: string) => `/orders/${id}`,
    create: '/orders',
    update: (id: string) => `/orders/${id}`,
    cancel: (id: string) => `/orders/${id}/cancel`,
    userOrders: (userId: string) => `/users/${userId}/orders`,
  },

  // Transactions
  transactions: {
    list: '/transactions',
    detail: (id: string) => `/transactions/${id}`,
    create: '/transactions',
    userTransactions: (userId: string) => `/users/${userId}/transactions`,
  },

  // Posts (News)
  posts: {
    list: '/posts',
    detail: (id: string) => `/posts/${id}`,
    create: '/posts',
    update: (id: string) => `/posts/${id}`,
    delete: (id: string) => `/posts/${id}`,
    bySlug: (slug: string) => `/posts/slug/${slug}`,
  },

  // Advertisements
  advertisements: {
    list: '/advertisements',
    detail: (id: string) => `/advertisements/${id}`,
    create: '/advertisements',
    update: (id: string) => `/advertisements/${id}`,
    delete: (id: string) => `/advertisements/${id}`,
    active: '/advertisements/active',
  },

  // Accounts
  accounts: {
    list: '/accounts',
    detail: (id: string) => `/accounts/${id}`,
    update: (id: string) => `/accounts/${id}`,
    subscription: (id: string) => `/accounts/${id}/subscription`,
  },

  // Payments
  payments: {
    list: '/payments',
    create: '/payments',
    detail: (id: string) => `/payments/${id}`,
  },

  // Invoices
  invoices: {
    list: '/invoices',
    detail: (id: string) => `/invoices/${id}`,
    create: '/invoices',
  },
};
