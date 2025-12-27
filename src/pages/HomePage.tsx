import React, { useEffect } from 'react';
import { Container, Box, Grid } from '@mui/material';
import BalanceCard from '../components/BalanceCard';
import ProfileCard from '../components/ProfileCard';
import Services from '../components/Services';
import Banners from '../components/Banners';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { fetchBalance } from '../services/balance';
import { colors } from '../constants/colors';
import { setProfile } from '../features/profile/profileSlice';
import { setBalance } from '../features/balance/balanceSlice';
import { fetchProfile } from '../services/profile';
import { toast } from 'react-toastify';

const HomePage = () => {
  const profile = useAppSelector((s) => s.profile.data);
  const balance = useAppSelector((s) => s.balance.value);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const dispatch = useAppDispatch();
  
  useEffect(() => {
    const loadBalance = async () => {
      try {
        const data = await fetchBalance();
        dispatch(setBalance(data.balance));
      } catch (err) {
        console.error(err);
      }
    };
    loadBalance();
  }, [dispatch]);

  useEffect(() => {
      if (token) {
        (async () => {
          try {
            const profile = await fetchProfile();
            dispatch(setProfile(profile));
          } catch {
            toast.error('Gagal mengambil profil user');
          }
        })();
      }
  }, [token, dispatch]);



  const displayName = profile ? `${profile.first_name} ${profile.last_name}` : '---';
  const avatar = profile?.profile_image;
  return (
    <Box sx={{ minHeight: '100vh', width: '100%', bgcolor: colors.white }}>
      <Container maxWidth="xl">
        <Grid container spacing={3} sx={{ mt: 4, mb: 3 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <ProfileCard name={displayName} avatarSrc={avatar ?? undefined} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <BalanceCard amount={balance ?? 0} />
          </Grid>
        </Grid>
        <Services />
        <Banners />
      </Container>
    </Box>
  );
};

export default HomePage;
