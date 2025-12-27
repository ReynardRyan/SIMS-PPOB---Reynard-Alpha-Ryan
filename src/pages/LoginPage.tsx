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
  LockOutlined
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../app/hooks';
import { setProfile } from '../features/profile/profileSlice';
import { fetchProfile } from '../services/profile';
import loginIllustration from '../assets/Illustrasi Login.png';
import logo from '../assets/Logo.png';
import { login as loginRequest } from '../services/auth';
import type { AxiosError } from 'axios';
import { colors } from '../constants/colors';

const schema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
});

type LoginFormData = z.infer<typeof schema>;

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(schema),
  });

  const [loading, setLoading] = useState(false);
  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      const { token } = await loginRequest({
        email: data.email,
        password: data.password,
      });
      if (token) {
        localStorage.setItem('token', token);
        try {
          const profile = await fetchProfile();
          dispatch(setProfile(profile));
        } catch {
          toast.error('Gagal mengambil profil user');
        }
        toast.success('Login Berhasil!');
        navigate('/home');
      } else {
        toast.error('Login gagal');
      }
    } catch (err) {
      const e = err as AxiosError<any>;
      const msg = (e.response?.data as any)?.message ?? 'Login gagal';
      toast.error(String(msg));
    } finally {
      setLoading(false);
    }
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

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
            Masuk atau buat akun<br />untuk memulai
          </Typography>

          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
            <TextField
              margin="normal"
              fullWidth
              id="email"
              placeholder="masukan email anda"
              autoComplete="email"
              autoFocus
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
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="masukan password anda"
              autoComplete="current-password"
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
              {loading ? 'Memproses...' : 'Masuk'}
            </Button>
            
            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                belum punya akun?{' '}
                <Link href="/registration" variant="body2" sx={{ color: colors.primary, textDecoration: 'none', fontWeight: 'bold' }}>
                  registrasi di sini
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
            alt="Login Illustration"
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

export default LoginPage;
