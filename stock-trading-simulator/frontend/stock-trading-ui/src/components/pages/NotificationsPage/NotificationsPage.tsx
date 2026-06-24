import { useEffect } from 'react';
import { Box, Typography, List, Button } from '@mui/material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { notificationApi } from '../../../api/notificationApi';
import { NotificationItem } from '../../molecules/NotificationItem/NotificationItem';
import { LoadingSpinner } from '../../atoms/LoadingSpinner/LoadingSpinner';
import { clearUnread } from '../../../store/notificationSlice';

export function NotificationsPage() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationApi.getNotifications(0, 50),
  });

  const markAllReadMutation = useMutation({
    mutationFn: notificationApi.markAllRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      dispatch(clearUnread());
    },
  });

  const markOneReadMutation = useMutation({
    mutationFn: (id: number) => notificationApi.markOneRead(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  useEffect(() => {
    dispatch(clearUnread());
  }, [dispatch]);

  if (isLoading) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700}>Notifications</Typography>
        <Button onClick={() => markAllReadMutation.mutate()} disabled={markAllReadMutation.isPending}>
          Mark all as read
        </Button>
      </Box>

      <List>
        {data?.notifications.map((n) => (
          <NotificationItem key={n.id} notification={n} onClick={() => !n.isRead && markOneReadMutation.mutate(n.id)} />
        ))}
      </List>
    </Box>
  );
}
