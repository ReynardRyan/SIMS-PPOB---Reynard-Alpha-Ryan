import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { Transaction } from '../services/transaction';
import { formatDate, formatCurrency } from '../utils/format';
import { colors } from '../constants/colors';

type Props = {
  transaction: Transaction;
};

const TransactionCard = ({ transaction }: Props) => {
  const isTopUp = transaction.transaction_type === 'TOPUP';
  const color = isTopUp ? colors.success : colors.primary;
  const symbol = isTopUp ? '+ ' : '- ';

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2, '&:last-child': { pb: 2 } }}>
        <Box>
          <Typography variant="h6" fontWeight="bold" sx={{ color, mb: 0.5 }}>
            {symbol}
            {formatCurrency(transaction.total_amount)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {formatDate(transaction.created_on)}
          </Typography>
        </Box>
        <Typography variant="body2" fontWeight="500">
          {transaction.description}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default TransactionCard;
