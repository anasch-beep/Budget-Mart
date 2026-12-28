import { configureStore } from '@reduxjs/toolkit';
import budgetReducer from './budgetSlice';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    budget: budgetReducer,
    cart: cartReducer
  }
});