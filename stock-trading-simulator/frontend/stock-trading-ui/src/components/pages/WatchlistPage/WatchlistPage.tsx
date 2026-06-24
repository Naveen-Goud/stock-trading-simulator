import { useState } from 'react';
import {
  Box, Typography, Button, Card, CardContent, CardHeader, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Chip, Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { portfolioApi } from '../../../api/portfolioApi';
import { LoadingSpinner } from '../../atoms/LoadingSpinner/LoadingSpinner';
import { PriceTag } from '../../atoms/PriceTag/PriceTag';

export function WatchlistPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [addItemOpen, setAddItemOpen] = useState<number | null>(null);
  const [newSymbol, setNewSymbol] = useState('');
  const queryClient = useQueryClient();

  const { data: watchlists, isLoading } = useQuery({
    queryKey: ['watchlists'],
    queryFn: portfolioApi.getWatchlists,
  });

  const createMutation = useMutation({
    mutationFn: (name: string) => portfolioApi.createWatchlist(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlists'] });
      setCreateOpen(false);
      setNewName('');
    },
  });

  const addItemMutation = useMutation({
    mutationFn: ({ watchlistId, symbol }: { watchlistId: number; symbol: string }) =>
      portfolioApi.addWatchlistItem(watchlistId, symbol.toUpperCase()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlists'] });
      setAddItemOpen(null);
      setNewSymbol('');
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: ({ watchlistId, symbol }: { watchlistId: number; symbol: string }) =>
      portfolioApi.removeWatchlistItem(watchlistId, symbol),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlists'] }),
  });

  if (isLoading) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700}>Watchlists</Typography>
        <Button startIcon={<AddIcon />} variant="contained" onClick={() => setCreateOpen(true)}>
          New Watchlist
        </Button>
      </Box>

      <Stack spacing={2}>
        {watchlists?.map((wl) => (
          <Card key={wl.id}>
            <CardHeader
              title={wl.name}
              action={
                <IconButton onClick={() => setAddItemOpen(wl.id)}>
                  <AddIcon />
                </IconButton>
              }
            />
            <CardContent>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {wl.items.length === 0 && (
                  <Typography variant="body2" color="text.secondary">No stocks added yet.</Typography>
                )}
                {wl.items.map((item) => (
                  <Chip
                    key={item.symbol}
                    label={
                      <Box display="flex" alignItems="center" gap={1}>
                        {item.symbol}
                        <PriceTag price={item.currentPrice} size="small" />
                      </Box>
                    }
                    onDelete={() => removeItemMutation.mutate({ watchlistId: wl.id, symbol: item.symbol })}
                    deleteIcon={<DeleteIcon />}
                  />
                ))}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Dialog open={createOpen} onClose={() => setCreateOpen(false)}>
        <DialogTitle>Create Watchlist</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Watchlist name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateOpen(false)}>Cancel</Button>
          <Button variant="contained" disabled={!newName.trim()} onClick={() => createMutation.mutate(newName)}>
            Create
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={addItemOpen !== null} onClose={() => setAddItemOpen(null)}>
        <DialogTitle>Add Stock Symbol</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Symbol (e.g. AAPL)"
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddItemOpen(null)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!newSymbol.trim()}
            onClick={() => addItemOpen !== null && addItemMutation.mutate({ watchlistId: addItemOpen, symbol: newSymbol })}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
