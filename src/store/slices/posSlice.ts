import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  medicine_id: string;
  medicine_name: string;
  quantity: number;
  unit_price: number;
  discount_percent?: number;
  discount_amount?: number;
  vat_percent: number;
  is_prescription: boolean;
}

export interface PaymentDetails {
  method: 'cash' | 'card' | 'mobile_banking' | 'due';
  amount: number;
  reference?: string;
}

interface POSState {
  cartItems: CartItem[];
  discountPercent: number;
  discountAmount: number;
  vatPercent: number;
  subtotal: number;
  total: number;
  paymentMethod: PaymentDetails['method'] | null;
  paymentDetails: PaymentDetails | null;
  isHeld: boolean;
  heldBillId?: string;
  searchQuery: string;
}

const initialState: POSState = {
  cartItems: [],
  discountPercent: 0,
  discountAmount: 0,
  vatPercent: 0,
  subtotal: 0,
  total: 0,
  paymentMethod: null,
  paymentDetails: null,
  isHeld: false,
  searchQuery: '',
};

const calculateTotals = (items: CartItem[], discountAmount: number, vatPercent: number) => {
  const subtotal = items.reduce((sum, item) => {
    const itemDiscount = item.discount_amount || 0;
    const itemPrice = (item.unit_price * item.quantity) - itemDiscount;
    return sum + itemPrice;
  }, 0);

  const vatAmount = (subtotal - discountAmount) * (vatPercent / 100);
  const total = subtotal - discountAmount + vatAmount;

  return { subtotal, total };
};

const posSlice = createSlice({
  name: 'pos',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existing = state.cartItems.find((item) => item.medicine_id === action.payload.medicine_id);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.cartItems.push(action.payload);
      }
      const totals = calculateTotals(state.cartItems, state.discountAmount, state.vatPercent);
      state.subtotal = totals.subtotal;
      state.total = totals.total;
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cartItems = state.cartItems.filter((item) => item.medicine_id !== action.payload);
      const totals = calculateTotals(state.cartItems, state.discountAmount, state.vatPercent);
      state.subtotal = totals.subtotal;
      state.total = totals.total;
    },

    updateQuantity: (state, action: PayloadAction<{ medicineId: string; quantity: number }>) => {
      const item = state.cartItems.find((item) => item.medicine_id === action.payload.medicineId);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
      const totals = calculateTotals(state.cartItems, state.discountAmount, state.vatPercent);
      state.subtotal = totals.subtotal;
      state.total = totals.total;
    },

    setDiscount: (state, action: PayloadAction<{ percent?: number; amount?: number }>) => {
      if (action.payload.percent !== undefined) {
        state.discountPercent = action.payload.percent;
        state.discountAmount = (state.subtotal * action.payload.percent) / 100;
      } else if (action.payload.amount !== undefined) {
        state.discountAmount = action.payload.amount;
        state.discountPercent = (action.payload.amount / state.subtotal) * 100;
      }
      const totals = calculateTotals(state.cartItems, state.discountAmount, state.vatPercent);
      state.total = totals.total;
    },

    setVAT: (state, action: PayloadAction<number>) => {
      state.vatPercent = action.payload;
      const totals = calculateTotals(state.cartItems, state.discountAmount, state.vatPercent);
      state.total = totals.total;
    },

    setPaymentMethod: (state, action: PayloadAction<PaymentDetails>) => {
      state.paymentMethod = action.payload.method;
      state.paymentDetails = action.payload;
    },

    holdBill: (state, action: PayloadAction<string>) => {
      state.isHeld = true;
      state.heldBillId = action.payload;
    },

    clearCart: (state) => {
      state.cartItems = [];
      state.discountPercent = 0;
      state.discountAmount = 0;
      state.subtotal = 0;
      state.total = 0;
      state.paymentMethod = null;
      state.paymentDetails = null;
      state.isHeld = false;
      state.heldBillId = undefined;
    },

    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  setDiscount,
  setVAT,
  setPaymentMethod,
  holdBill,
  clearCart,
  setSearchQuery,
} = posSlice.actions;

export default posSlice.reducer;
