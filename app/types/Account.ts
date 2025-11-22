import type { User } from './User';

export interface Account {
  id: string;
  user: User;
  accountType: 'personal' | 'business' | 'enterprise';
  planType: 'free' | 'basic' | 'premium' | 'enterprise';
  balance: number;
  currency: string;
  status: 'active' | 'suspended' | 'closed';
  subscriptionStatus: 'active' | 'cancelled' | 'expired' | 'trial';
  subscriptionStartDate?: string;
  subscriptionEndDate?: string;
  paymentMethods: {
    id: string;
    type: string;
    lastFour: string;
    expiryDate: string;
    isDefault: boolean;
  }[];
  billingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: string;
  updatedAt: string;
}
