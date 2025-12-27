import React from 'react';
import { Dialog, DialogContent, Typography, Box } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { colors } from '../constants/colors';

type Props = {
  open: boolean;
  amount: number;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
};

const ConfirmDialog = ({ open, amount, message = 'Top Up', onConfirm, onCancel, isLoading }: Props) => {
  const formattedAmount = `Rp${amount.toLocaleString('id-ID')}`;

  return (
    <Dialog
      open={open}
      onClose={!isLoading ? onCancel : undefined}
      PaperProps={{
        sx: { borderRadius: 4, p: 2, minWidth: 320, textAlign: 'center' },
      }}
    >
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ color: colors.primary, mb: 2 }}>
          <AccountBalanceWalletIcon sx={{ fontSize: 64 }} />
        </Box>
        <Typography variant="body1" sx={{ mb: 1 }}>
          Anda yakin untuk {message} sebesar
        </Typography>
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
          {formattedAmount} ?
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: colors.primary, cursor: 'pointer', fontWeight: 'bold', mb: 2 }}
          onClick={!isLoading ? onConfirm : undefined}
        >
          {isLoading ? 'Memproses...' : `Ya, lanjutkan ${message}`}
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
          onClick={!isLoading ? onCancel : undefined}
        >
          Batalkan
        </Typography>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;
