import { Outlet } from 'react-router';
import { Header } from '~/components/layout/Header';
import { DashboardSidebar } from '~/components/layout/DashboardSidebar';

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <DashboardSidebar />
        <main className="flex-1 ml-64 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
