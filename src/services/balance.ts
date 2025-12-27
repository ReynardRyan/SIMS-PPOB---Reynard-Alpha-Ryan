import { api } from './api';

export interface BalanceData {
  balance: number;
}

export async function fetchBalance(): Promise<BalanceData> {
  const res = await api.get('/balance');
  return res.data?.data ?? res.data;
}
