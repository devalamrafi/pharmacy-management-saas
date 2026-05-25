import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { apiClient } from '@/src/lib/api';

export interface StockEntry {
  medicine_id: string;
  batch_number: string;
  quantity: number;
  expiry_date: string;
}

export interface StockTransaction {
  id: string;
  store_id: string;
  medicine_id: string;
  type: 'stock_in' | 'stock_out' | 'adjustment' | 'return';
  quantity: number;
  reason?: string;
  batch_number?: string;
  created_at: string;
}

export interface InventoryAlert {
  id: string;
  medicine_id: string;
  medicine_name: string;
  alert_type: 'low_stock' | 'expired' | 'expiring_soon';
  current_stock: number;
  threshold: number;
  expiry_date?: string;
}

interface InventoryState {
  stockLevels: Record<string, number>;
  transactions: StockTransaction[];
  alerts: InventoryAlert[];
  isLoading: boolean;
  error: string | null;
}

const initialState: InventoryState = {
  stockLevels: {},
  transactions: [],
  alerts: [],
  isLoading: false,
  error: null,
};

export const fetchStockLevels = createAsyncThunk(
  'inventory/fetchStockLevels',
  async (storeId: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<Record<string, number>>('/inventory/stock-levels', {
        params: { store_id: storeId },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stock levels');
    }
  }
);

export const fetchInventoryAlerts = createAsyncThunk(
  'inventory/fetchAlerts',
  async (storeId: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<InventoryAlert[]>('/inventory/alerts', {
        params: { store_id: storeId },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch alerts');
    }
  }
);

export const createStockIn = createAsyncThunk(
  'inventory/createStockIn',
  async (
    data: {
      store_id: string;
      medicines: StockEntry[];
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.post<StockTransaction[]>('/inventory/stock-in', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create stock in');
    }
  }
);

export const createStockOut = createAsyncThunk(
  'inventory/createStockOut',
  async (
    data: {
      store_id: string;
      medicine_id: string;
      quantity: number;
      reason: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.post<StockTransaction>('/inventory/stock-out', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create stock out');
    }
  }
);

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchStockLevels.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchStockLevels.fulfilled, (state, action) => {
      state.isLoading = false;
      state.stockLevels = action.payload;
    });
    builder.addCase(fetchStockLevels.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(fetchInventoryAlerts.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchInventoryAlerts.fulfilled, (state, action) => {
      state.isLoading = false;
      state.alerts = action.payload;
    });
    builder.addCase(fetchInventoryAlerts.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(createStockIn.fulfilled, (state, action) => {
      state.transactions.push(...action.payload);
    });

    builder.addCase(createStockOut.fulfilled, (state, action) => {
      state.transactions.push(action.payload);
    });
  },
});

export const { clearError } = inventorySlice.actions;
export default inventorySlice.reducer;
