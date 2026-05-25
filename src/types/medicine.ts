export interface Medicine {
  id: string;
  name: string;
  generic_name: string;
  brand: string;
  category: string;
  manufacturer: string;
  batch_number: string;
  barcode: string;
  sku: string;
  dosage: string;
  strength: string;
  purchase_price: number;
  selling_price: number;
  expiry_date: string;
  stock_quantity: number;
  rack_location: string;
  vat_tax: number;
  discount: number;
  image_url?: string;
  store_id: string;
  created_at: string;
  updated_at: string;
}

export interface MedicineCategory {
  id: string;
  name: string;
  description?: string;
}

export interface MedicineFilter {
  category?: string;
  brand?: string;
  manufacturer?: string;
  searchText?: string;
  minPrice?: number;
  maxPrice?: number;
}
