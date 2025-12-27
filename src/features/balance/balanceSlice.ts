import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type BalanceState = {
  value: number | null;
};

const initialState: BalanceState = {
  value: null,
};

const balanceSlice = createSlice({
  name: 'balance',
  initialState,
  reducers: {
    setBalance(state, action: PayloadAction<number | null>) {
      state.value = action.payload;
    },
  },
});

export const { setBalance } = balanceSlice.actions;
export default balanceSlice.reducer;
