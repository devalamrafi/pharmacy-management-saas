import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiClient } from '@/src/lib/api';

export interface SaleItem {
  medicine_id: string;
  medicine_name: string;
  quantity: number;
  unit_price: number;
  discount_amount: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  store_id: string;
  invoice_number: string;
  items: SaleItem[];
  subtotal: number;
  discount_amount: number;
  vat_amount: number;
  total: number;
  payment_method: 'cash' | 'card' | 'mobile_banking' | 'due';
  payment_status: 'paid' | 'pending' | 'partial';
  cashier_id: string;
  customer_name?: string;
  notes?: string;
  created_at: string;
}

interface SalesState {
  sales: Sale[];
  selectedSale: Sale | null;
  filters: {
    startDate?: string;
    endDate?: string;
    paymentMethod?: string;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: SalesState = {
  sales: [],
  selectedSale: null,
  filters: {},
  pagination: { page: 1, limit: 20, total: 0 },
  isLoading: false,
  error: null,
};

export const createSale = createAsyncThunk(
  'sales/createSale',
  async (saleData: Omit<Sale, 'id' | 'created_at'>, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<Sale>('/sales', saleData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create sale');
    }
  }
);

export const fetchSales = createAsyncThunk(
  'sales/fetchSales',
  async (
    params: {
      store_id: string;
      page?: number;
      limit?: number;
      filters?: any;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.get<{ sales: Sale[]; total: number }>('/sales', { params });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch sales');
    }
  }
);

export const fetchSaleById = createAsyncThunk(
  'sales/fetchSaleById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<Sale>(`/sales/${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch sale');
    }
  }
);

export const processSaleReturn = createAsyncThunk(
  'sales/processSaleReturn',
  async (
    data: {
      sale_id: string;
      items: Array<{ medicine_id: string; quantity: number }>;
      reason: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.post<Sale>('/sales/return', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to process return');
    }
  }
);

const salesSlice = createSlice({
  name: 'sales',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(createSale.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(createSale.fulfilled, (state, action) => {
      state.isLoading = false;
      state.sales.push(action.payload);
    });
    builder.addCase(createSale.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(fetchSales.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchSales.fulfilled, (state, action) => {
      state.isLoading = false;
      state.sales = action.payload.sales;
      state.pagination.total = action.payload.total;
    });
    builder.addCase(fetchSales.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(fetchSaleById.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchSaleById.fulfilled, (state, action) => {
      state.isLoading = false;
      state.selectedSale = action.payload;
    });
    builder.addCase(fetchSaleById.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(processSaleReturn.fulfilled, (state, action) => {
      const index = state.sales.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) {
        state.sales[index] = action.payload;
      }
    });
  },
});

export default salesSlice.reducer;
