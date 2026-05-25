export interface DashboardStats {
  total_sales: number;
  todays_sales: number;
  monthly_revenue: number;
  low_stock_count: number;
  expired_medicines_count: number;
  pending_purchases_count: number;
}

export interface TopSellingMedicine {
  id: string;
  name: string;
  units_sold: number;
  revenue: number;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  name?: string;
}

export interface DashboardAlert {
  id: string;
  type: 'low_stock' | 'expired' | 'expiring_soon' | 'pending_purchase';
  medicine_id?: string;
  medicine_name?: string;
  message: string;
  severity: 'info' | 'warning' | 'danger';
}
