import React from 'react';
import { Dialog, DialogContent, Typography, Box } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { colors } from '../constants/colors';

export type StatusType = 'success' | 'failed';

type Props = {
  open: boolean;
  type: StatusType;
  amount: number;
  message?: string;
  onClose: () => void;
};

const StatusDialog = ({ open, type, amount, message = 'Top Up', onClose }: Props) => {
  const formattedAmount = `Rp${amount.toLocaleString('id-ID')}`;
  const isSuccess = type === 'success';

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { borderRadius: 4, p: 2, minWidth: 320, textAlign: 'center' },
      }}
    >
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ color: isSuccess ? colors.success : colors.error, mb: 2 }}>
          {isSuccess ? <CheckCircleIcon sx={{ fontSize: 64 }} /> : <CancelIcon sx={{ fontSize: 64 }} />}
        </Box>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {message} sebesar
        </Typography>
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 1 }}>
          {formattedAmount}
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          {isSuccess ? 'berhasil!' : 'gagal'}
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: colors.primary, cursor: 'pointer', fontWeight: 'bold' }}
          onClick={onClose}
        >
          Kembali ke Beranda
        </Typography>
      </DialogContent>
    </Dialog>
  );
};

export default StatusDialog;
