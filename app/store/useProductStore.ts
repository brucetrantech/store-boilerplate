import { create } from 'zustand';
import { api } from '~/lib/api/axios';
import type { Product } from '~/types/Product';
import { logger } from '~/lib/zustand-logger';

interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  setSelectedProduct: (product: Product | null) => void;
}

export const useProductStore = create<ProductState>(
  logger(
    (set) => ({
      products: [],
      selectedProduct: null,
      loading: false,
      error: null,
      fetchProducts: async () => {
        set({ loading: true, error: null });
        try {
          const data = await api.get<Product[]>('/products');
          set({ products: data, loading: false });
        } catch (err: any) {
          set({ 
            error: err.message || 'Failed to fetch products', 
            loading: false 
          });
        }
      },
      setSelectedProduct: (product) => set({ selectedProduct: product }),
    }),
    'Product Store'
  )
);
