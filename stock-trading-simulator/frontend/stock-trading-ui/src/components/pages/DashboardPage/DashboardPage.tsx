import { Box, Typography, Grid, Paper } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { portfolioApi } from '../../../api/portfolioApi';
import { marketApi } from '../../../api/marketApi';
import { PortfolioSummaryPanel } from '../../organisms/PortfolioSummaryPanel/PortfolioSummaryPanel';
import { StockCard } from '../../molecules/StockCard/StockCard';
import { LoadingSpinner } from '../../atoms/LoadingSpinner/LoadingSpinner';
import type { RootState } from '../../../store';
import { useNavigate } from 'react-router-dom';

export function DashboardPage() {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const { data: portfolio, isLoading: portfolioLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: portfolioApi.getPortfolio,
  });

  const { data: stocksPage, isLoading: stocksLoading } = useQuery({
    queryKey: ['stocks', 0, 6],
    queryFn: () => marketApi.getStocks(0, 6),
  });

  if (portfolioLoading || stocksLoading) return <LoadingSpinner />;

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={1}>
        Welcome back{user ? `, ${user.username}` : ''}
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Wallet balance: ${user?.walletBalance.toFixed(2)}
      </Typography>

      {portfolio && (
        <Box mb={4}>
          <PortfolioSummaryPanel summary={portfolio} />
        </Box>
      )}

      <Typography variant="h6" fontWeight={600} mb={2}>Market Movers</Typography>
      <Grid container spacing={2}>
        {stocksPage?.stocks.map((stock) => (
          <Grid item xs={12} sm={6} md={4} key={stock.symbol}>
            <StockCard stock={stock} onClick={() => navigate(`/market/${stock.symbol}`)} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
