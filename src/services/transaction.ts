import { api } from './api';

export interface Transaction {
  invoice_number: string;
  transaction_type: 'TOPUP' | 'PAYMENT';
  description: string;
  total_amount: number;
  created_on: string;
}

export interface TransactionHistoryResponse {
  offset: number;
  limit: number;
  records: Transaction[];
}

export async function transactionHistory(offset: number, limit: number): Promise<TransactionHistoryResponse> {
  const res = await api.get('/transaction/history', {
    params: {
      offset,
      limit,
    },
  });
  return res.data?.data ?? res.data;
}

export async function createTransaction(service_code: string): Promise<Transaction> {
  const res = await api.post('/transaction', { service_code });
  return res.data?.data ?? res.data;
}

export async function topup(amount: number): Promise<{ balance: number }> {
  const res = await api.post('/topup', { top_up_amount: amount });
  return res.data?.data ?? res.data;
}
