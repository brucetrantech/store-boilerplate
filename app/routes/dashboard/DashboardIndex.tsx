import type { Route } from "./+types/DashboardIndex";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';
import { DollarSign, Package, ShoppingCart, Users } from 'lucide-react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - Pharmacist Store" },
    { name: "description", content: "Dashboard overview" },
  ];
}

export default function DashboardIndex() {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,231.89',
      change: '+20.1% from last month',
      icon: DollarSign,
    },
    {
      title: 'Products',
      value: '1,234',
      change: '+15 new this month',
      icon: Package,
    },
    {
      title: 'Orders',
      value: '573',
      change: '+12% from last month',
      icon: ShoppingCart,
    },
    {
      title: 'Users',
      value: '2,350',
      change: '+180 new this month',
      icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">No recent orders to display.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">No product data available.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
