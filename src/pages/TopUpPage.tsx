import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Grid, TextField, Button, InputAdornment } from '@mui/material';
import MoneyIcon from '@mui/icons-material/Money';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import BalanceCard from '../components/BalanceCard';
import ProfileCard from '../components/ProfileCard';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { fetchBalance } from '../services/balance';
import { setBalance } from '../features/balance/balanceSlice';
import { topup } from '../services/transaction';

import ConfirmDialog from '../components/ConfirmDialog';
import StatusDialog, { StatusType } from '../components/StatusDialog';
import { colors } from '../constants/colors';

const availAmounts = [10000, 20000, 50000, 100000, 250000, 500000];

const topUpSchema = z.object({
  amount: z.number()
    .min(10000, 'Minimal top up Rp 10.000')
    .max(1000000, 'Maksimal top up Rp 1.000.000'),
});

type TopUpFormValues = z.infer<typeof topUpSchema>;

const TopUpPage = () => {
  const profile = useAppSelector((s) => s.profile.data);
  const balance = useAppSelector((s) => s.balance.value);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const { register, handleSubmit, setValue, watch, formState: { isValid, errors } } = useForm<TopUpFormValues>({
    resolver: zodResolver(topUpSchema),
    mode: 'onChange',
  });

  const amount = watch('amount');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [statusType, setStatusType] = useState<StatusType>('success');

  useEffect(() => {
    register('amount');
  }, [register]);

  const loadBalance = async () => {
    try {
      const data = await fetchBalance();
      dispatch(setBalance(data.balance));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (balance === null) {
      loadBalance();
    }
  }, [balance, dispatch]);

  const handleTopUpSubmit = () => {
    setConfirmOpen(true);
  };

  const handleConfirmTopUp = async () => {
    if (typeof amount !== 'number') return;
    
    setLoading(true);
    setConfirmOpen(false);

    try {
      await topup(amount);
      setStatusType('success');
      setStatusOpen(true);
      loadBalance();
    } catch (error: any) {
      console.error(error);
      setStatusType('failed');
      setStatusOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseStatus = () => {
    setStatusOpen(false);
    navigate('/home');
  };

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

        <Box sx={{ mb: 4 }}>
          <Typography variant="body1">Silahkan masukan</Typography>
          <Typography variant="h4" fontWeight="bold">Nominal Top Up</Typography>
        </Box>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 7 }}>
            <TextField
              name="amount"
              fullWidth
              placeholder="masukan nominal Top Up"
              type="text"
              value={amount ? amount.toLocaleString('id-ID') : ''}
              onChange={(e) => {
                const val = e.target.value.replace(/\./g, '');
                if (val === '') {
                  setValue('amount', 0, { shouldValidate: true });
                  return;
                }
                const num = Number(val);
                if (!isNaN(num)) {
                  setValue('amount', num, { shouldValidate: true });
                }
              }}
              error={!!errors.amount}
              helperText={errors.amount?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MoneyIcon />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />
            <Button
              variant="contained"
              fullWidth
              size="large"
              disabled={!isValid || loading}
              onClick={handleSubmit(handleTopUpSubmit)}
              sx={{ 
                bgcolor: isValid ? colors.primary : colors.border,
                color: colors.white,
                '&:hover': { bgcolor: isValid ? colors.primaryHover : colors.border },
                py: 1.5,
                fontWeight: 'bold'
              }}
            >
              Top Up
            </Button>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
             <Grid container spacing={2}>
                {availAmounts.map((preset) => (
                  <Grid size={{ xs: 4 }} key={preset}>
                    <Button
                      variant="outlined"
                      fullWidth
                      onClick={() => setValue('amount', preset, { shouldValidate: true })}
                      sx={{ 
                        color: colors.textPrimary, 
                        borderColor: colors.grey,
                        borderRadius: 2,
                        py: 1.5,
                        textTransform: 'none',
                        fontSize: '1rem'
                      }}
                    >
                      Rp{preset.toLocaleString('id-ID')}
                    </Button>
                  </Grid>
                ))}
             </Grid>
          </Grid>
        </Grid>
        
        <ConfirmDialog
          open={confirmOpen}
          amount={typeof amount === 'number' ? amount : 0}
          onConfirm={handleConfirmTopUp}
          onCancel={() => setConfirmOpen(false)}
          isLoading={loading}
        />
        
        <StatusDialog
          open={statusOpen}
          type={statusType}
          amount={typeof amount === 'number' ? amount : 0}
          onClose={handleCloseStatus}
        />
      </Container>
    </Box>
  );
};

export default TopUpPage;
