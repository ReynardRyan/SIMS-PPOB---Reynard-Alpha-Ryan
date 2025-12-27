import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Profile = {
  email: string;
  first_name: string;
  last_name: string;
  profile_image?: string;
};

type ProfileState = {
  data: Profile | null;
};

const initialState: ProfileState = {
  data: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile(state, action: PayloadAction<Profile | null>) {
      state.data = action.payload;
    },
    clearProfile(state) {
      state.data = null;
    },
  },
});

export const { setProfile, clearProfile } = profileSlice.actions;
export default profileSlice.reducer;

