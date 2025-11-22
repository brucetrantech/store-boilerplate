import type { Route } from "./+types/DashboardPayments";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Payments - Dashboard" },
    { name: "description", content: "Manage payments" },
  ];
}

export default function DashboardPayments() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Payments</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>All Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Payment list will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
