import { useState } from 'react';
import { Box, Typography, TextField, MenuItem } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { marketApi } from '../../../api/marketApi';
import { StockTable } from '../../organisms/StockTable/StockTable';
import { LoadingSpinner } from '../../atoms/LoadingSpinner/LoadingSpinner';
import { useDebounce } from '../../../hooks/useDebounce';

export function StockMarketPage() {
  const [page, setPage] = useState(0);
  const [sector, setSector] = useState('');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const debouncedSearch = useDebounce(search, 400);

  const { data: sectors } = useQuery({ queryKey: ['sectors'], queryFn: marketApi.getSectors });

  const { data, isLoading } = useQuery({
    queryKey: ['stocks', page, sector, debouncedSearch],
    queryFn: () =>
      debouncedSearch
        ? marketApi.search(debouncedSearch, page, 20)
        : marketApi.getStocks(page, 20, sector || undefined),
  });

  if (isLoading) return <LoadingSpinner />;

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={3}>Stock Market</Typography>

      <Box display="flex" gap={2} mb={3}>
        <TextField label="Search stocks" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ flexGrow: 1 }} />
        <TextField select label="Sector" value={sector} onChange={(e) => setSector(e.target.value)} sx={{ minWidth: 200 }}>
          <MenuItem value="">All Sectors</MenuItem>
          {sectors?.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Box>

      {data && (
        <StockTable
          stocks={data.stocks}
          totalElements={data.totalElements}
          page={page}
          size={20}
          onPageChange={setPage}
          onRowClick={(symbol) => navigate(`/market/${symbol}`)}
        />
      )}
    </Box>
  );
}
