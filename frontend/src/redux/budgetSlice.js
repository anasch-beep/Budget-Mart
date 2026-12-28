import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sessionBudget: 0,
  remainingBalance: 0,
  usagePercentage: 0,
  alertStatus: 'WITHIN_LIMIT', // WITHIN_LIMIT, WARNING_50, WARNING_75, CRITICAL_WARNING, EXCEEDED
  alertMessage: '',
  recommendations: []
};

const budgetSlice = createSlice({
  name: 'budget',
  initialState,
  reducers: {
    setSessionBudget: (state, action) => {
      state.sessionBudget = action.payload;
      state.remainingBalance = action.payload;
      state.usagePercentage = 0;
      state.alertStatus = 'WITHIN_LIMIT';
    },
    updateBudgetStatus: (state, action) => {
      state.alertStatus = action.payload.status;
      state.alertMessage = action.payload.alertMessage || '';
      state.remainingBalance = action.payload.remainingBalance ?? state.remainingBalance;
      state.usagePercentage = action.payload.usagePercentage ?? state.usagePercentage;
      state.recommendations = action.payload.recommendations || [];
    },
    resetBudget: (state) => {
      return initialState;
    }
  }
});

export const { setSessionBudget, updateBudgetStatus, resetBudget } = budgetSlice.actions;
export default budgetSlice.reducer;