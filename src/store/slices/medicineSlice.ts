import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { apiClient } from '@/src/lib/api';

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
}

interface MedicineState {
  medicines: Medicine[];
  selectedMedicine: Medicine | null;
  filters: {
    category?: string;
    brand?: string;
    manufacturer?: string;
    searchText?: string;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: MedicineState = {
  medicines:  [
  {
    id: 'MED-001',
    name: 'Napa Extra',
    generic_name: 'Paracetamol + Caffeine',
    brand: 'Beximco',
    category: 'Pain Relief',
    manufacturer: 'Beximco Pharmaceuticals Ltd.',
    batch_number: 'BXP24001',
    barcode: '8901234567001',
    sku: 'NAPA-EX-01',
    dosage: 'Tablet',
    strength: '500mg + 65mg',
    purchase_price: 2.5,
    selling_price: 3,
    expiry_date: '2027-06-30',
    stock_quantity: 500,
    rack_location: 'A1-R2',
    vat_tax: 5,
    discount: 2,
    image_url: 'https://example.com/images/napa-extra.jpg',
    store_id:  '',
  },

  {
    id: 'MED-002',
    name: 'Seclo',
    generic_name: 'Omeprazole',
    brand: 'Square',
    category: 'Gastric',
    manufacturer: 'Square Pharmaceuticals Ltd.',
    batch_number: 'SQL24045',
    barcode: '8901234567002',
    sku: 'SEC-20-01',
    dosage: 'Capsule',
    strength: '20mg',
    purchase_price: 5,
    selling_price: 7,
    expiry_date: '2026-11-15',
    stock_quantity: 300,
    rack_location: 'B2-R1',
    vat_tax: 5,
    discount: 0,
    image_url: 'https://example.com/images/seclo.jpg',
    store_id:  '',
  },

  {
    id: 'MED-003',
    name: 'Ace',
    generic_name: 'Paracetamol',
    brand: 'Square',
    category: 'Fever',
    manufacturer: 'Square Pharmaceuticals Ltd.',
    batch_number: 'ACE24011',
    barcode: '8901234567003',
    sku: 'ACE-500-01',
    dosage: 'Tablet',
    strength: '500mg',
    purchase_price: 1.2,
    selling_price: 2,
    expiry_date: '2028-01-10',
    stock_quantity: 1000,
    rack_location: 'A2-R3',
    vat_tax: 5,
    discount: 1,
    image_url: 'https://example.com/images/ace.jpg',
    store_id:  '',
  },

  {
    id: 'MED-004',
    name: 'Maxpro',
    generic_name: 'Esomeprazole',
    brand: 'Renata',
    category: 'Gastric',
    manufacturer: 'Renata Limited',
    batch_number: 'REN24088',
    barcode: '8901234567004',
    sku: 'MAX-40-01',
    dosage: 'Capsule',
    strength: '40mg',
    purchase_price: 8,
    selling_price: 10,
    expiry_date: '2027-03-20',
    stock_quantity: 250,
    rack_location: 'B1-R4',
    vat_tax: 5,
    discount: 3,
    image_url: 'https://example.com/images/maxpro.jpg',
    store_id:  '',
  },

  {
    id: 'MED-005',
    name: 'Monas',
    generic_name: 'Montelukast',
    brand: 'Incepta',
    category: 'Allergy',
    manufacturer: 'Incepta Pharmaceuticals Ltd.',
    batch_number: 'INC24121',
    barcode: '8901234567005',
    sku: 'MON-10-01',
    dosage: 'Tablet',
    strength: '10mg',
    purchase_price: 12,
    selling_price: 15,
    expiry_date: '2026-08-25',
    stock_quantity: 180,
    rack_location: 'C1-R1',
    vat_tax: 5,
    discount: 5,
    image_url: 'https://example.com/images/monas.jpg',
    store_id:  '',
  },
],
  selectedMedicine: null,
  filters: {},
  pagination: { page: 1, limit: 20, total: 0 },
  isLoading: false,
  error: null,
};

export const fetchMedicines = createAsyncThunk(
  'medicine/fetchMedicines',
  async (params: { store_id: string; page?: number; limit?: number; filters?: any }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<{ medicines: Medicine[]; total: number }>('/medicines', { params });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch medicines');
    }
  }
);

export const fetchMedicineById = createAsyncThunk(
  'medicine/fetchMedicineById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<Medicine>(`/medicines/${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch medicine');
    }
  }
);

export const createMedicine = createAsyncThunk(
  'medicine/createMedicine',
  async (data: Omit<Medicine, 'id'>, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<Medicine>('/medicines', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create medicine');
    }
  }
);

export const updateMedicine = createAsyncThunk(
  'medicine/updateMedicine',
  async ({ id, data }: { id: string; data: Partial<Medicine> }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<Medicine>(`/medicines/${id}`, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update medicine');
    }
  }
);

export const deleteMedicine = createAsyncThunk(
  'medicine/deleteMedicine',
  async (id: string, { rejectWithValue }) => {
    try {
      await apiClient.delete(`/medicines/${id}`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete medicine');
    }
  }
);

const medicineSlice = createSlice({
  name: 'medicine',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<{ key: string; value: any }>) => {
      state.filters[action.payload.key as keyof typeof state.filters] = action.payload.value;
      state.pagination.page = 1;
    },
    clearFilters: (state) => {
      state.filters = {};
      state.pagination.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMedicines.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchMedicines.fulfilled, (state, action) => {
      state.isLoading = false;
      state.medicines = action.payload.medicines;
      state.pagination.total = action.payload.total;
    });
    builder.addCase(fetchMedicines.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(fetchMedicineById.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchMedicineById.fulfilled, (state, action) => {
      state.isLoading = false;
      state.selectedMedicine = action.payload;
    });
    builder.addCase(fetchMedicineById.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(createMedicine.fulfilled, (state, action) => {
      state.medicines.push(action.payload);
    });

    builder.addCase(updateMedicine.fulfilled, (state, action) => {
      const index = state.medicines.findIndex((m) => m.id === action.payload.id);
      if (index !== -1) {
        state.medicines[index] = action.payload;
      }
      state.selectedMedicine = action.payload;
    });

    builder.addCase(deleteMedicine.fulfilled, (state, action) => {
      state.medicines = state.medicines.filter((m) => m.id !== action.payload);
    });
  },
});

export const { setFilter, clearFilters, setPage } = medicineSlice.actions;
export default medicineSlice.reducer;
