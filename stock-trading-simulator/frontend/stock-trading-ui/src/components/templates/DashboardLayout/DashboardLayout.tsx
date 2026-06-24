import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import StarIcon from '@mui/icons-material/Star';
import HistoryIcon from '@mui/icons-material/History';
import { NavigationBar } from '../../organisms/NavigationBar/NavigationBar';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const DRAWER_WIDTH = 220;

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> },
  { label: 'Market', path: '/market', icon: <ShowChartIcon /> },
  { label: 'Portfolio', path: '/portfolio', icon: <AccountBalanceWalletIcon /> },
  { label: 'Watchlist', path: '/watchlist', icon: <StarIcon /> },
  { label: 'History', path: '/history', icon: <HistoryIcon /> },
];

export function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box display="flex" minHeight="100vh">
      <Drawer variant="permanent" sx={{ width: DRAWER_WIDTH, flexShrink: 0, ['& .MuiDrawer-paper']: { width: DRAWER_WIDTH } }}>
        <Toolbar />
        <List>
          {navItems.map((item) => (
            <ListItemButton key={item.path} selected={location.pathname === item.path} onClick={() => navigate(item.path)}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box flexGrow={1}>
        <NavigationBar />
        <Box p={3}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
