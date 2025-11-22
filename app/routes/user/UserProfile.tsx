import type { Route } from "./+types/UserProfile";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/Card';
import { useAuthStore } from '~/store/useAuthStore';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "My Profile - Pharmacist Store" },
    { name: "description", content: "View and manage your profile" },
  ];
}

export default function UserProfile() {
  const { user } = useAuthStore();

  if (!user) {
    return <div>Please log in to view your profile.</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Profile</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Your account details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Name</label>
            <p className="text-lg">{user.name}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <p className="text-lg">{user.email}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Role</label>
            <p className="text-lg capitalize">{user.role}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
