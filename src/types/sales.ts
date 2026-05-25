export interface SaleLineItem {
  medicine_id: string;
  medicine_name: string;
  quantity: number;
  unit_price: number;
  discount_amount: number;
  vat_amount: number;
  subtotal: number;
  is_prescription: boolean;
}

export type PaymentMethod = 'cash' | 'card' | 'mobile_banking' | 'due';
export type PaymentStatus = 'paid' | 'pending' | 'partial';

export interface Sale {
  id: string;
  store_id: string;
  invoice_number: string;
  items: SaleLineItem[];
  subtotal: number;
  discount_amount: number;
  vat_amount: number;
  total: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  amount_paid?: number;
  change_amount?: number;
  cashier_id: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string;
  notes?: string;
  held: boolean;
  created_at: string;
  updated_at: string;
}

export interface Invoice {
  id: string;
  sale_id: string;
  store_id: string;
  invoice_number: string;
  items: SaleLineItem[];
  subtotal: number;
  discount_amount: number;
  vat_amount: number;
  total: number;
  payment_method: PaymentMethod;
  customer_name?: string;
  customer_phone?: string;
  notes?: string;
  generated_at: string;
}
