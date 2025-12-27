import { api } from './api';
import type { Profile } from '../features/profile/profileSlice';

export async function fetchProfile(): Promise<Profile> {
  const res = await api.get('/profile');
  const data = res.data?.data ?? res.data;
  const profile = data as Profile;
  const normalize = (url?: string) => (url ? url.replace(/`/g, '').trim() : url);
  return {
    ...profile,
    profile_image: normalize(profile.profile_image),
  };
}

export interface UpdateProfilePayload {
  first_name: string;
  last_name: string;
}

export async function updateProfile(payload: UpdateProfilePayload): Promise<Profile> {
  const res = await api.put('/profile/update', payload);
  const data = res.data?.data ?? res.data;
  const profile = data as Profile;
  const normalize = (url?: string) => (url ? url.replace(/`/g, '').trim() : url);
  return {
    ...profile,
    profile_image: normalize(profile.profile_image),
  };
}

export async function updateProfileImage(file: File): Promise<Profile> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await api.put('/profile/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  const data = res.data?.data ?? res.data;
  const profile = data as Profile;
  const normalize = (url?: string) => (url ? url.replace(/`/g, '').trim() : url);
  return {
    ...profile,
    profile_image: normalize(profile.profile_image),
  };
}
