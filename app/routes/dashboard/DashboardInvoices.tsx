import type { Route } from "./+types/DashboardInvoices";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';
import { Button } from '~/components/ui/Button';
import { Plus } from 'lucide-react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Invoices - Dashboard" },
    { name: "description", content: "Manage invoices" },
  ];
}

export default function DashboardInvoices() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Invoices</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Invoice
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Invoice list will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
