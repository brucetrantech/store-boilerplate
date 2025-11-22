import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProductCard } from './ProductCard';
import type { Product } from '~/types/Product';

const meta = {
  title: 'Product/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleProduct: Product = {
  id: '1',
  name: 'Aspirin 500mg',
  description: 'Pain relief medication for headaches, muscle aches, and fever reduction.',
  price: 12.99,
  originalPrice: 15.99,
  discount: 20,
  category: 'Pain Relief',
  brand: 'Generic',
  images: ['https://via.placeholder.com/400'],
  thumbnail: 'https://via.placeholder.com/400',
  stock: 100,
  sku: 'ASP-500-100',
  status: 'active',
  rating: 4.5,
  reviewCount: 128,
  tags: ['pain relief', 'fever', 'otc'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const Default: Story = {
  args: {
    product: sampleProduct,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};

export const OnSale: Story = {
  args: {
    product: {
      ...sampleProduct,
      price: 9.99,
      originalPrice: 15.99,
      discount: 38,
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};

export const OutOfStock: Story = {
  args: {
    product: {
      ...sampleProduct,
      stock: 0,
      status: 'out_of_stock',
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};

export const NoReviews: Story = {
  args: {
    product: {
      ...sampleProduct,
      rating: undefined,
      reviewCount: undefined,
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};
