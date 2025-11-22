import type { User } from './User';
import type { Order } from './Order';

export interface Transaction {
  id: string;
  transactionNumber: string;
  order: Order;
  user: User;
  amount: number;
  currency: string;
  paymentMethod: 'credit_card' | 'debit_card' | 'paypal' | 'stripe' | 'bank_transfer';
  status: 'pending' | 'completed' | 'failed' | 'refunded' | 'cancelled';
  gateway?: string;
  gatewayTransactionId?: string;
  description?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}
