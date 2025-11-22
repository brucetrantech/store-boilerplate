import type { Route } from "./+types/UserProfileProducts";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';
import { EmptyState } from '~/components/ui/EmptyState';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "My Products - Pharmacist Store" },
    { name: "description", content: "Manage your listed products" },
  ];
}

export default function UserProfileProducts() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Products</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Your Listed Products</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState 
            title="No products yet" 
            description="You haven't listed any products. Start selling now!"
          />
        </CardContent>
      </Card>
    </div>
  );
}
