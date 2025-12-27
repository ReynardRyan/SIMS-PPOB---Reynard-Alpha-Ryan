import { api } from './api';

export type ServiceItem = {
  service_code: string;
  service_name: string;
  service_icon: string;
  service_tariff: number;
};

export async function services(): Promise<ServiceItem[]> {
  const res = await api.get('/services');
  const data = res.data?.data ?? res.data;
  return Array.isArray(data) ? (data as ServiceItem[]) : [];
}

