import { Card, CardContent, Typography, Box } from '@mui/material';
import { PriceTag } from '../../atoms/PriceTag/PriceTag';
import type { Stock } from '../../../types/market.types';

interface StockCardProps {
  stock: Stock;
  onClick?: () => void;
}

export function StockCard({ stock, onClick }: StockCardProps) {
  return (
    <Card onClick={onClick} sx={{ cursor: onClick ? 'pointer' : 'default', '&:hover': { boxShadow: 4 } }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="subtitle1" fontWeight={700}>{stock.symbol}</Typography>
            <Typography variant="body2" color="text.secondary" noWrap maxWidth={140}>
              {stock.companyName}
            </Typography>
          </Box>
          <PriceTag price={stock.currentPrice} changePercent={stock.changePercent} />
        </Box>
      </CardContent>
    </Card>
  );
}
