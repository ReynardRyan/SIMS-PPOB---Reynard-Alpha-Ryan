import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Grid, Button } from '@mui/material';
import BalanceCard from '../components/BalanceCard';
import ProfileCard from '../components/ProfileCard';
import TransactionCard from '../components/TransactionCard';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { transactionHistory, Transaction } from '../services/transaction';
import { fetchBalance } from '../services/balance';
import { setBalance } from '../features/balance/balanceSlice';
import { fetchProfile } from '../services/profile';
import { setProfile } from '../features/profile/profileSlice';
import { colors } from '../constants/colors';

const TransactionPage = () => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((s) => s.profile.data);
  const balance = useAppSelector((s) => s.balance.value);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [offset, setOffset] = useState(0);
  const [limit] = useState(5);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!profile) {
      (async () => {
        try {
          const p = await fetchProfile();
          dispatch(setProfile(p));
        } catch {}
      })();
    }
  }, [profile, dispatch]);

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
    loadTransactions(0);
  }, []);

  const loadTransactions = async (currentOffset: number) => {
    setLoading(true);
    try {
      const data = await transactionHistory(currentOffset, limit);
      if (currentOffset === 0) {
        setTransactions(data.records);
      } else {
        setTransactions((prev) => [...prev, ...data.records]);
      }
      
      if (data.records.length < limit) {
        setHasMore(false);
      }
      setOffset(currentOffset + limit);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowMore = () => {
    loadTransactions(offset);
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
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
          Semua Transaksi
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {transactions.map((trx, index) => (
            <TransactionCard key={`${trx.invoice_number}-${index}`} transaction={trx} />
          ))}
        </Box>

        {hasMore && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 4 }}>
            <Button
              variant="text"
              onClick={handleShowMore}
              disabled={loading}
              sx={{ color: colors.primary, fontWeight: 'bold' }}
            >
              Show more
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default TransactionPage;
