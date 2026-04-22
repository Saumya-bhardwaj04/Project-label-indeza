import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../data/dummyData';

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  couponDiscount: number;
  isDrawerOpen: boolean;
  lastAddedItem: CartItem | null;
  drawerItem: CartItem | null;
}

const initialState: CartState = {
  items: [],
  couponDiscount: 0,
  isDrawerOpen: false,
  lastAddedItem: null,
  drawerItem: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find(
        i => i.product.id === action.payload.product.id && i.size === action.payload.size && i.color === action.payload.color
      );
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      state.lastAddedItem = action.payload;
      state.drawerItem = action.payload;
      state.isDrawerOpen = true;
    },
    removeItem: (state, action: PayloadAction<{ id: string; size: string; color: string }>) => {
      state.items = state.items.filter(
        i => !(i.product.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color)
      );
    },
    updateQty: (state, action: PayloadAction<{ id: string; size: string; color: string; qty: number }>) => {
      const item = state.items.find(
        i => i.product.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
      );
      if (item && action.payload.qty > 0) {
        item.quantity = action.payload.qty;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.couponDiscount = 0;
      state.isDrawerOpen = false;
      state.lastAddedItem = null;
      state.drawerItem = null;
    },
    applyCoupon: (state, action: PayloadAction<number>) => {
      state.couponDiscount = action.payload;
    },
    openCartDrawer: (state, action: PayloadAction<CartItem>) => {
      state.drawerItem = action.payload;
      state.lastAddedItem = null;
      state.isDrawerOpen = true;
    },
    closeCartDrawer: (state) => {
      state.isDrawerOpen = false;
      state.lastAddedItem = null;
    },
  },
});

export const { addItem, removeItem, updateQty, clearCart, applyCoupon, openCartDrawer, closeCartDrawer } = cartSlice.actions;
export default cartSlice.reducer;
