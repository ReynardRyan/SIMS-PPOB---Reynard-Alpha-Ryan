import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Box, Typography, Container } from '@mui/material';
import logo from '../assets/Logo.png';
import { colors } from '../constants/colors';

const Navbar = () => {
  return (
    <Box
      component="header"
      sx={{
        borderBottom: `1px solid ${colors.border}`,
        bgcolor: colors.background,
      }}
    >
      <Container maxWidth="xl" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 2 }}>
        <Link to="/home" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="Logo" style={{ marginRight: 10 }} />
          <Typography variant="h6" fontWeight="bold">SIMS PPOB</Typography>
        </Link>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <NavLink
            to="/topup"
            style={({ isActive }) => ({
              color: isActive ? colors.primary : colors.textDark,
              textDecoration: 'none',
              fontWeight: isActive ? 700 : 500,
            })}
          >
            Top Up
          </NavLink>
          <NavLink
            to="/transaction"
            style={({ isActive }) => ({
              color: isActive ? colors.primary : colors.textDark,
              textDecoration: 'none',
              fontWeight: isActive ? 700 : 500,
            })}
          >
            Transaction
          </NavLink>
          <NavLink
            to="/account"
            style={({ isActive }) => ({
              color: isActive ? colors.primary : colors.textDark,
              textDecoration: 'none',
              fontWeight: isActive ? 700 : 500,
            })}
          >
            Akun
          </NavLink>
        </Box>
      </Container>
    </Box>
  );
};

export default Navbar;
