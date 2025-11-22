import type { Route } from "./+types/DashboardProducts";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';
import { Button } from '~/components/ui/Button';
import { Plus } from 'lucide-react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product Management - Dashboard" },
    { name: "description", content: "Manage products" },
  ];
}

export default function DashboardProducts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products Management</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Products</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Product list will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
