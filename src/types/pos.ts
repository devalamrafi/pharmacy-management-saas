export interface POSCartItem {
  medicine_id: string;
  medicine_name: string;
  quantity: number;
  unit_price: number;
  discount_percent?: number;
  discount_amount?: number;
  vat_percent: number;
  is_prescription: boolean;
  batch_number?: string;
}

export type PaymentMethod = 'cash' | 'card' | 'mobile_banking' | 'due';

export interface PaymentDetails {
  method: PaymentMethod;
  amount: number;
  reference?: string;
  card_last_four?: string;
  customer_name?: string;
}

export interface POSTransaction {
  id: string;
  store_id: string;
  invoice_number: string;
  items: POSCartItem[];
  subtotal: number;
  discount_amount: number;
  vat_amount: number;
  total: number;
  payment: PaymentDetails;
  notes?: string;
  created_at: string;
}
