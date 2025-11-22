import type { Route } from "./+types/DashboardOrders";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Order Management - Dashboard" },
    { name: "description", content: "Manage orders" },
  ];
}

export default function DashboardOrders() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders Management</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Order list will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
