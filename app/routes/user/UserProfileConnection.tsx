import type { Route } from "./+types/UserProfileConnection";
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';
import { EmptyState } from '~/components/ui/EmptyState';
import { Users } from 'lucide-react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Connections - Pharmacist Store" },
    { name: "description", content: "Manage your connections" },
  ];
}

export default function UserProfileConnection() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Connections</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Your Connections</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState 
            title="No connections yet" 
            description="Start connecting with other users to expand your network."
            icon={<Users className="h-12 w-12 text-muted-foreground mb-4" />}
          />
        </CardContent>
      </Card>
    </div>
  );
}
