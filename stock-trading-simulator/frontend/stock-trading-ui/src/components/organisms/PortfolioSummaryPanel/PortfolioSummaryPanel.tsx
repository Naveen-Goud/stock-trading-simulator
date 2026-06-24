import { Grid, Paper, Typography } from '@mui/material';
import { formatCurrency, formatPercent } from '../../../utils/formatters';
import type { PortfolioSummary } from '../../../types/portfolio.types';

export function PortfolioSummaryPanel({ summary }: { summary: PortfolioSummary }) {
  const isProfit = summary.totalProfitLoss >= 0;

  const cards = [
    { label: 'Total Invested', value: formatCurrency(summary.totalInvested) },
    { label: 'Current Value', value: formatCurrency(summary.currentValue) },
    {
      label: 'Total P&L',
      value: `${isProfit ? '+' : ''}${formatCurrency(summary.totalProfitLoss)}`,
      color: isProfit ? 'success.main' : 'error.main',
    },
    {
      label: 'P&L %',
      value: formatPercent(summary.totalProfitLossPercent),
      color: isProfit ? 'success.main' : 'error.main',
    },
  ];

  return (
    <Grid container spacing={2}>
      {cards.map((card) => (
        <Grid item xs={6} md={3} key={card.label}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="body2" color="text.secondary">{card.label}</Typography>
            <Typography variant="h6" fontWeight={700} color={card.color ?? 'text.primary'}>
              {card.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
