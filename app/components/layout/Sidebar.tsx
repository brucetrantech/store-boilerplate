import { Link } from 'react-router';
import { cn } from '~/lib/utils';
import { useUIStore } from '~/store/useUIStore';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { sidebarOpen } = useUIStore();

  return (
    <aside
      className={cn(
        'fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r bg-background transition-transform duration-300 md:translate-x-0',
        !sidebarOpen && '-translate-x-full',
        className
      )}
    >
      <div className="flex flex-col gap-2 p-4">
        <h3 className="mb-2 text-lg font-semibold">Menu</h3>
        <Link
          to="/"
          className="rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
        >
          Home
        </Link>
        <Link
          to="/products"
          className="rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
        >
          Products
        </Link>
        <Link
          to="/news"
          className="rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
        >
          News
        </Link>
      </div>
    </aside>
  );
}
