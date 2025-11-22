import { Outlet } from 'react-router';
import { Header } from '~/components/layout/Header';

export function UserLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <aside className="md:col-span-1">
            <div className="sticky top-20 space-y-2 border rounded-lg p-4">
              <h3 className="font-semibold mb-4">Account</h3>
              <a
                href="/user/profile"
                className="block rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
              >
                Profile
              </a>
              <a
                href="/user/profile/products"
                className="block rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
              >
                My Products
              </a>
              <a
                href="/user/profile/settings"
                className="block rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
              >
                Settings
              </a>
              <a
                href="/user/profile/connection"
                className="block rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
              >
                Connections
              </a>
            </div>
          </aside>
          <main className="md:col-span-3">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
