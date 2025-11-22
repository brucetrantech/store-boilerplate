import type { Route } from "./+types/ProductDetail";
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '~/components/ui/Button';
import { Card } from '~/components/ui/Card';
import { LoadingSpinner } from '~/components/ui/LoadingSpinner';
import { ErrorState } from '~/components/ui/ErrorState';
import { api } from '~/lib/api/axios';
import type { Product } from '~/types/Product';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product Details - Pharmacist Store" },
    { name: "description", content: "View detailed information about our pharmaceutical products" },
  ];
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await api.get<Product>(`/products/${id}`);
        setProduct(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} />;
  if (!product) return <ErrorState message="Product not found" />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div className="aspect-square overflow-hidden rounded-lg border">
          <img
            src={product.thumbnail || product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="grid grid-cols-4 gap-4">
          {product.images.slice(0, 4).map((image, index) => (
            <div key={index} className="aspect-square overflow-hidden rounded-lg border">
              <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 font-medium">{product.rating?.toFixed(1) || 'N/A'}</span>
            </div>
            {product.reviewCount && (
              <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
            )}
          </div>
        </div>

        <Card className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="bg-destructive text-destructive-foreground px-3 py-1 rounded-md font-semibold">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              </>
            )}
          </div>

          <div className="space-y-2 mb-6">
            <p className="text-sm">
              <span className="font-medium">Brand:</span> {product.brand || 'N/A'}
            </p>
            <p className="text-sm">
              <span className="font-medium">Category:</span> {product.category}
            </p>
            <p className="text-sm">
              <span className="font-medium">SKU:</span> {product.sku}
            </p>
            <p className="text-sm">
              <span className="font-medium">Stock:</span>{' '}
              <span className={product.stock > 0 ? 'text-green-600' : 'text-destructive'}>
                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
              </span>
            </p>
          </div>

          <Button className="w-full" size="lg" disabled={product.status === 'out_of_stock'}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </Card>

        <div>
          <h2 className="text-xl font-semibold mb-3">Description</h2>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        {product.tags && product.tags.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-3">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span key={tag} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
