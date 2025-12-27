import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, Typography, Box, Grid, TextField, Button, InputAdornment } from '@mui/material';
import MoneyIcon from '@mui/icons-material/Money';
import { toast } from 'react-toastify';
import BalanceCard from '../components/BalanceCard';
import ProfileCard from '../components/ProfileCard';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { fetchBalance } from '../services/balance';
import { setBalance } from '../features/balance/balanceSlice';
import { services, ServiceItem } from '../services/services';
import { createTransaction } from '../services/transaction';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import ConfirmDialog from '../components/ConfirmDialog';
import StatusDialog, { StatusType } from '../components/StatusDialog';
import { colors } from '../constants/colors';

type PaymentFormValues = {
  amount: string;
};

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const profile = useAppSelector((s) => s.profile.data);
  const balance = useAppSelector((s) => s.balance.value);
  const [service, setService] = useState<ServiceItem | null>(location.state?.service || null);
  const [loading, setLoading] = useState(!service);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const { register, handleSubmit, setValue } = useForm<PaymentFormValues>({
    defaultValues: {
      amount: service ? service.service_tariff.toLocaleString('id-ID') : '',
    }
  });

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [statusType, setStatusType] = useState<StatusType>('success');

  useEffect(() => {
    if (balance === null) {
      (async () => {
        try {
          const data = await fetchBalance();
          dispatch(setBalance(data.balance));
        } catch (err) {
          console.error(err);
        }
      })();
    }
  }, [balance, dispatch]);

  useEffect(() => {
    if (!service) {
       setLoading(false);
    }
  }, [service]);

  const handlePaymentSubmit = () => {
    if (!service) return;
    setConfirmOpen(true);
  };

  const handleConfirmPayment = async () => {
    if (!service) return;
    setPaymentLoading(true);
    setConfirmOpen(false);

    try {
      await createTransaction(service.service_code);
      setStatusType('success');
      setStatusOpen(true);
      const data = await fetchBalance();
      dispatch(setBalance(data.balance));
    } catch (error) {
      console.error(error);
      setStatusType('failed');
      setStatusOpen(true);
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleCloseStatus = () => {
    setStatusOpen(false);
    navigate('/home');
  };

  const displayName = profile ? `${profile.first_name} ${profile.last_name}` : '---';
  const avatar = profile?.profile_image;
  const normalizeIconUrl = (url: string) => url ? url.replace(/`/g, '').trim() : '';

  if (loading) {
    return <Box sx={{ p: 4, textAlign: 'center' }}><Typography>Loading...</Typography></Box>;
  }

  if (!service) {
    return <Box sx={{ p: 4, textAlign: 'center' }}><Typography>Service not found</Typography></Box>;
  }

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

        <Typography variant="body1" sx={{ mt: 4, mb: 2 }}>
          Pembayaran
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Box
            component="img"
            src={normalizeIconUrl(service.service_icon)}
            alt={service.service_name}
            sx={{ width: 32, height: 32, mr: 1.5 }}
          />
          <Typography variant="h6" fontWeight="bold">
            {service.service_name}
          </Typography>
        </Box>

        <Box sx={{ width: '100%' }}>
            <TextField
              {...register('amount')}
              fullWidth
              InputProps={{
                readOnly: true,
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
              color="error"
              fullWidth
              size="large"
              sx={{ fontWeight: 'bold' }}
              onClick={handleSubmit(handlePaymentSubmit)}
              disabled={paymentLoading}
            >
              {paymentLoading ? 'Memproses...' : 'Bayar'}
            </Button>
        </Box>
        <ConfirmDialog
          open={confirmOpen}
          amount={service.service_tariff}
          message={`Beli ${service.service_name}`}
          onConfirm={handleConfirmPayment}
          onCancel={() => setConfirmOpen(false)}
          isLoading={paymentLoading}
        />
        
        <StatusDialog
          open={statusOpen}
          type={statusType}
          amount={service.service_tariff}
          message={`Beli ${service.service_name}`}
          onClose={handleCloseStatus}
        />
      </Container>
    </Box>
  );
};

export default PaymentPage;
