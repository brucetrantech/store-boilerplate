import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("layouts/PublicLayout.tsx", [
    index("routes/public/Home.tsx"),
    route("products", "routes/public/Products.tsx"),
    route("products/:id", "routes/public/ProductDetail.tsx"),
    route("news", "routes/public/News.tsx"),
    route("news/:slug", "routes/public/NewsDetail.tsx"),
    route("signin", "routes/public/SignIn.tsx"),
    route("signup", "routes/public/SignUp.tsx"),
  ]),
  
  layout("layouts/UserLayout.tsx", [
    route("user/profile", "routes/user/UserProfile.tsx"),
    route("user/profile/products", "routes/user/UserProfileProducts.tsx"),
    route("user/profile/settings", "routes/user/UserProfileSettings.tsx"),
    route("user/profile/connection", "routes/user/UserProfileConnection.tsx"),
  ]),

  route("dashboard/login", "routes/dashboard/DashboardLogin.tsx"),
  
  layout("layouts/DashboardLayout.tsx", [
    route("dashboard", "routes/dashboard/DashboardIndex.tsx"),
    route("dashboard/products", "routes/dashboard/DashboardProducts.tsx"),
    route("dashboard/users", "routes/dashboard/DashboardUsers.tsx"),
    route("dashboard/orders", "routes/dashboard/DashboardOrders.tsx"),
    route("dashboard/transactions", "routes/dashboard/DashboardTransactions.tsx"),
    route("dashboard/payments", "routes/dashboard/DashboardPayments.tsx"),
    route("dashboard/invoices", "routes/dashboard/DashboardInvoices.tsx"),
  ]),
] satisfies RouteConfig;
