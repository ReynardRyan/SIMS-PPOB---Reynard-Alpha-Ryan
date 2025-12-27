import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  InputAdornment, 
  IconButton,
  Grid,
  Link
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff, 
  AlternateEmail, 
  LockOutlined,
  Person
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import loginIllustration from '../assets/Illustrasi Login.png';
import logo from '../assets/Logo.png';
import { registerUser } from '../services/auth';
import type { AxiosError } from 'axios';
import { colors } from '../constants/colors';

const schema = z.object({
  email: z.string().email('Format email tidak valid'),
  firstName: z.string().min(1, 'Nama depan wajib diisi'),
  lastName: z.string().min(1, 'Nama belakang wajib diisi'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
  confirmPassword: z.string().min(8, 'Konfirmasi password minimal 8 karakter'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak sama",
  path: ["confirmPassword"],
});

type RegistrationFormData = z.infer<typeof schema>;

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<RegistrationFormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: RegistrationFormData) => {
    try {
      setLoading(true);
      await registerUser({
        email: data.email,
        first_name: data.firstName,
        last_name: data.lastName,
        password: data.password,
      });
      toast.success('Registrasi Berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      const e = err as AxiosError<any>;
      const msg = e.response?.data?.message || 'Registrasi gagal';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword((show) => !show);

  return (
    <Grid container component="main" sx={{ height: '100vh', overflow: 'hidden' }}>
      <Grid size={{ xs: 12, sm: 6 }} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', p: 4, height: '100%' }}>
        <Box sx={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
             <img src={logo} alt="Logo" style={{ marginRight: 8 }} />
             <Typography variant="h6" fontWeight="bold">
               SIMS PPOB
             </Typography>
          </Box>

          <Typography component="h1" variant="h5" sx={{ mb: 4, textAlign: 'center', fontWeight: 'bold' }}>
            Lengkapi data untuk<br />membuat akun
          </Typography>

          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
            <TextField
              margin="normal"
              fullWidth
              id="email"
              placeholder="masukan email anda"
              autoComplete="email"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AlternateEmail sx={{ color: colors.grey }} />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />
            
            <TextField
              margin="normal"
              fullWidth
              id="firstName"
              placeholder="nama depan"
              autoComplete="given-name"
              {...register('firstName')}
              error={!!errors.firstName}
              helperText={errors.firstName?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person sx={{ color: colors.grey }} />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />

            <TextField
              margin="normal"
              fullWidth
              id="lastName"
              placeholder="nama belakang"
              autoComplete="family-name"
              {...register('lastName')}
              error={!!errors.lastName}
              helperText={errors.lastName?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person sx={{ color: colors.grey }} />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />

            <TextField
              margin="normal"
              fullWidth
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="buat password"
              autoComplete="new-password"
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: colors.grey }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff sx={{ color: colors.grey }} /> : <Visibility sx={{ color: colors.grey }} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />

            <TextField
              margin="normal"
              fullWidth
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="konfirmasi password"
              autoComplete="new-password"
              {...register('confirmPassword')}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: colors.grey }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle confirm password visibility"
                      onClick={handleClickShowConfirmPassword}
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff sx={{ color: colors.grey }} /> : <Visibility sx={{ color: colors.grey }} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 4 }}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ 
                mt: 1, 
                mb: 2, 
                bgcolor: colors.primary, 
                '&:hover': { bgcolor: colors.primaryHover },
                py: 1.5,
                fontWeight: 'bold'
              }}
              disabled={loading}
            >
              {loading ? 'Memproses...' : 'Registrasi'}
            </Button>
            
            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                sudah punya akun? {' '}
                <Link href="/login" variant="body2" sx={{ color: colors.primary, textDecoration: 'none', fontWeight: 'bold' }}>
                  login di sini
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Grid>
      <Grid 
        size={{ xs: 12, sm: 6 }}
        sx={{
          bgcolor: colors.backgroundLight,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
          <Box 
            component="img"
            src={loginIllustration}
            alt="Registration Illustration"
            sx={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                display: { xs: 'none', sm: 'block' } 
            }}
          />
      </Grid>
    </Grid>
  );
};

export default RegistrationPage;
