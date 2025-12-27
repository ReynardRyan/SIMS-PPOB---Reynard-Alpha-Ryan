import React, { useState } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import bg from '../assets/Background Saldo.png';
import { formatCurrency } from '../utils/format';
import { colors } from '../constants/colors';

type Props = {
  amount?: number;
};

const BalanceCard = ({ amount = 0 }: Props) => {
  const [hidden, setHidden] = useState(false);

  return (
    <Box
      sx={{
        bgcolor: colors.primary,
        color: colors.white,
        borderRadius: 4,
        p: 3,
        position: 'relative',
        overflow: 'hidden',
        minHeight: 140,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundImage: `url(${bg})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '95% center',
        backgroundSize: 'auto 100%',
      }}
    >
      <Typography variant="body2" sx={{ opacity: 0.9 }}>
        Saldo anda
      </Typography>
      <Typography variant="h3" sx={{ fontWeight: 800, mt: 1 }}>
        {hidden ? 'Rp •••••' : formatCurrency(amount)}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
        <Typography variant="body2" sx={{ mr: 1 }}>
          {hidden ? 'Lihat Saldo' : 'Tutup Saldo'}
        </Typography>
        <IconButton
          aria-label="toggle-balance-visibility"
          onClick={() => setHidden((v) => !v)}
          size="small"
          sx={{ color: colors.white }}
        >
          {hidden ? <Visibility /> : <VisibilityOff />}
        </IconButton>
      </Box>
    </Box>
  );
};

export default BalanceCard;
