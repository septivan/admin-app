import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import {
  AppBar, Toolbar, Button, Box, Typography, Snackbar, Alert,
  IconButton, Drawer, List, ListItem, ListItemText,
  useMediaQuery, useTheme
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import Login from './pages/Login'
import Employees from './pages/Employees'
import Attendance from './pages/Attendances'
import { useAdmin } from './contexts/adminContext'
import socket from './services/socket'

export default function App() {
  const { token, employeeName, logout, isAdmin } = useAdmin()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  const [toast, setToast] = React.useState<{ message: string; severity: 'error' | 'success' } | null>(null);


  React.useEffect(() => {
    socket.on('connect', () => {
      console.log('Connected to WebSocket');
    });

    socket.on('employeeUpdated', (payload) => {
      console.log('Notifikasi employee Changed :', payload);
      setToast({ message: `Profil diupdate: ${payload.name}`, severity: 'success' });
    });

    return () => {
      socket.off('connect');
      socket.off('employeeUpdated');
    };
  }, []);

  if (!token) {
    return (
      <Routes>
        <Route path="/*" element={<Login />} />
      </Routes>
    )
  }

  const navLinks = [
    { to: '/employees', label: 'Employees' },
    ...(isAdmin ? [{ to: '/attendance', label: 'Attendance' }] : [])
  ]

  return (
    <Box sx={{ width: '100%' }}>
      <AppBar position="static" sx={{ width: '100%' }}>
        <Toolbar
          sx={{
            width: '100%',
            px: { xs: 1, sm: 2, md: 3 },
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          {isMobile ? (
            <>
              <IconButton color="inherit" onClick={() => setDrawerOpen(true)}>
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
              >
                <List sx={{ width: 220 }}>
                  {navLinks.map((link) => (
                    <ListItem
                      button
                      key={link.to}
                      component={Link}
                      to={link.to}
                      onClick={() => setDrawerOpen(false)}
                    >
                      <ListItemText primary={link.label} />
                    </ListItem>
                  ))}
                </List>
              </Drawer>
              <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary', mr: 2 }}
                >
                  Hi, {employeeName}
                </Typography>
                <Button color="inherit" size="small" onClick={logout}>
                  Logout
                </Button>
              </Box>
            </>
          ) : (
            <>
              <Box sx={{ display: 'flex', gap: { sm: 1, md: 2, lg: 3 } }}>
                {navLinks.map((link) => (
                  <Button
                    key={link.to}
                    color="inherit"
                    component={Link}
                    to={link.to}
                    sx={{
                      fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem', lg: '1.1rem' }
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Box>
              <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
                <Typography
                  sx={{
                    color: 'text.secondary',
                    mr: 2,
                    fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem', lg: '1.1rem' }
                  }}
                >
                  Hi, {employeeName}
                </Typography>
                <Button
                  color="inherit"
                  onClick={logout}
                  sx={{
                    fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem', lg: '1.1rem' }
                  }}
                >
                  Logout
                </Button>
              </Box>
            </>
          )}
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/" element={<Navigate to="/employees" replace />} />
        <Route path="/employees" element={<Employees />} />
        {isAdmin && <Route path="/attendance" element={<Attendance />} />}
      </Routes>

      <Snackbar
        open={!!toast}
        autoHideDuration={4000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {toast ? (
          <Alert severity={toast.severity} sx={{ width: '100%' }}>
            {toast.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  )
}
