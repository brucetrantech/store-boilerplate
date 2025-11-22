import type { Route } from "./+types/DashboardTransactions";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Transactions - Dashboard" },
    { name: "description", content: "View transactions" },
  ];
}

export default function DashboardTransactions() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Transactions</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>All Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Transaction list will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
