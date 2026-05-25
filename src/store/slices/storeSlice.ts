import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface StoreInfo {
  id: string;
  name: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  license_number: string;
}

interface StoreState {
  stores: StoreInfo[];
  selectedStoreId: string | null;
  isLoading: boolean;
}

const initialState: StoreState = {
  stores: [],
  selectedStoreId: null,
  isLoading: false,
};

const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {
    setStores: (state, action: PayloadAction<StoreInfo[]>) => {
      state.stores = action.payload;
    },
    selectStore: (state, action: PayloadAction<string>) => {
      state.selectedStoreId = action.payload;
    },
    addStore: (state, action: PayloadAction<StoreInfo>) => {
      state.stores.push(action.payload);
    },
  },
});

export const { setStores, selectStore, addStore } = storeSlice.actions;
export default storeSlice.reducer;
