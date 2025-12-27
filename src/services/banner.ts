import { api } from './api';

export type BannerItem = {
  banner_name: string;
  banner_image: string;
  description: string;
};

export async function banners(): Promise<BannerItem[]> {
  const res = await api.get('/banner');
  const data = res.data?.data ?? res.data;
  return Array.isArray(data) ? (data as BannerItem[]) : [];
}

