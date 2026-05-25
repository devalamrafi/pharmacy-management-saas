export interface InventoryBatch {
  batch_number: string;
  quantity: number;
  expiry_date: string;
  purchase_price: number;
  created_at: string;
}

export interface StockLevel {
  medicine_id: string;
  medicine_name: string;
  current_stock: number;
  batches: InventoryBatch[];
  low_stock_threshold: number;
  is_low_stock: boolean;
}

export interface InventoryTransaction {
  id: string;
  store_id: string;
  medicine_id: string;
  type: 'stock_in' | 'stock_out' | 'adjustment' | 'return' | 'damaged';
  quantity: number;
  batch_number?: string;
  reason?: string;
  reference_number?: string;
  created_at: string;
  created_by: string;
}

export interface InventoryAlert {
  id: string;
  medicine_id: string;
  medicine_name: string;
  alert_type: 'low_stock' | 'expired' | 'expiring_soon' | 'damaged';
  current_stock: number;
  threshold?: number;
  expiry_date?: string;
  severity: 'info' | 'warning' | 'danger';
}
