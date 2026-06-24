import { createTheme } from '@mui/material';

export const theme = createTheme({
  palette: {
    primary: { main: '#1565c0' },
    success: { main: '#2e7d32' },
    error: { main: '#c62828' },
  },
  typography: { fontFamily: '"Inter", "Roboto", sans-serif' },
});
