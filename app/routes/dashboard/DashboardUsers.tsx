import type { Route } from "./+types/DashboardUsers";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';
import { Button } from '~/components/ui/Button';
import { UserPlus } from 'lucide-react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "User Management - Dashboard" },
    { name: "description", content: "Manage users" },
  ];
}

export default function DashboardUsers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Users Management</h1>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">User list will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
