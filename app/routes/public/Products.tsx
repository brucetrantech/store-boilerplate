import type { Route } from "./+types/Products";
import { useEffect } from 'react';
import { useProductStore } from '~/store/useProductStore';
import { ProductCard } from '~/components/product/ProductCard';
import { LoadingSpinner } from '~/components/ui/LoadingSpinner';
import { ErrorState } from '~/components/ui/ErrorState';
import { EmptyState } from '~/components/ui/EmptyState';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Products - Pharmacist Store" },
    { name: "description", content: "Browse our selection of quality pharmaceutical products" },
  ];
}

export default function Products() {
  const { products, loading, error, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={fetchProducts} />;
  }

  if (products.length === 0) {
    return <EmptyState title="No products found" description="Check back later for new products." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="text-muted-foreground">{products.length} products found</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
