import React, { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Navbar from './components/Navbar';
import 'react-toastify/dist/ReactToastify.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const hideNavbar =
    location.pathname === '/login' ||
    location.pathname === '/registration' ||
    !token;

  useEffect(() => {
    if (!token && location.pathname !== '/login' && location.pathname !== '/registration') {
      navigate('/login', { replace: true });
    }
  }, [token, location.pathname, navigate]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {!hideNavbar && <Navbar />}
      <Outlet />
      <ToastContainer position="top-right" autoClose={2000} />
    </ThemeProvider>
  );
}

export default App;
