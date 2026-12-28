import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
  cartTotal: 0
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.cartItems.find(i => i._id === item._id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }
      state.cartTotal = state.cartItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(i => i._id !== action.payload);
      state.cartTotal = state.cartItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.cartTotal = 0;
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;