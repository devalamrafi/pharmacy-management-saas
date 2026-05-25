import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiClient } from '@/src/lib/api';

export interface DashboardStats {
  total_sales: number;
  todays_sales: number;
  monthly_revenue: number;
  low_stock_count: number;
  expired_medicines_count: number;
  pending_purchases_count: number;
  top_selling_medicines: Array<{
    id: string;
    name: string;
    units_sold: number;
    revenue: number;
  }>;
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

interface DashboardState {
  stats: DashboardStats | null;
  salesChart: ChartDataPoint[];
  purchaseChart: ChartDataPoint[];
  profitChart: ChartDataPoint[];
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  salesChart: [],
  purchaseChart: [],
  profitChart: [],
  isLoading: false,
  error: null,
};

export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchStats',
  async (storeId: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<DashboardStats>('/dashboard/stats', {
        params: { store_id: storeId },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stats');
    }
  }
);

export const fetchChartData = createAsyncThunk(
  'dashboard/fetchChartData',
  async (
    params: {
      storeId: string;
      period?: 'week' | 'month' | 'year';
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.get<{
        sales: ChartDataPoint[];
        purchases: ChartDataPoint[];
        profit: ChartDataPoint[];
      }>('/dashboard/charts', {
        params: { store_id: params.storeId, period: params.period || 'month' },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch chart data');
    }
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchDashboardStats.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchDashboardStats.fulfilled, (state, action) => {
      state.isLoading = false;
      state.stats = action.payload;
    });
    builder.addCase(fetchDashboardStats.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(fetchChartData.fulfilled, (state, action) => {
      state.salesChart = action.payload.sales;
      state.purchaseChart = action.payload.purchases;
      state.profitChart = action.payload.profit;
    });
    builder.addCase(fetchChartData.rejected, (state, action) => {
      state.error = action.payload as string;
    });
  },
});

export default dashboardSlice.reducer;
