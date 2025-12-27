import React, { useEffect, useState, useRef } from 'react';
import { Container, Box, Typography, Avatar, TextField, InputAdornment, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { AlternateEmail, Person, Edit } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProfile, updateProfile, updateProfileImage } from '../services/profile';
import { setProfile } from '../features/profile/profileSlice';
import defaultAvatar from '../assets/Profile Photo.png';
import { logout } from '../services/auth';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'react-toastify';
import { colors } from '../constants/colors';

const profileSchema = z.object({
  first_name: z.string().min(1, 'Nama depan tidak boleh kosong'),
  last_name: z.string().min(1, 'Nama belakang tidak boleh kosong'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const AccountPage = () => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((s) => s.profile.data);
  const [editing, setEditing] = useState(false);
  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
    },
  });

  useEffect(() => {
    let mounted = true;
    if (!profile) {
      setLoading(true);
      (async () => {
        try {
          const p = await fetchProfile();
          if (mounted) dispatch(setProfile(p));
        } catch {
          toast.error('Gagal mengambil profil user');
        }
      })();
    }
    return () => {
      mounted = false;
    };
  }, [profile, dispatch]);

  useEffect(() => {
    if (profile) {
      setLoading(false);
      reset({
        first_name: profile.first_name,
        last_name: profile.last_name,
      });
    }
  }, [profile, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    setLoading(true);
    try {
      const updatedProfile = await updateProfile(data);
      dispatch(setProfile(updatedProfile));
      setEditing(false);
      toast.success('Profil berhasil diperbarui');
    } catch (error) {
      console.error(error);
      toast.error('Gagal memperbarui profil');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoutConfirm = () => {
    setOpenLogoutDialog(false);
    logout();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 100 * 1024) {
      toast.error('Ukuran file maksimal 100KB');
      return;
    }

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      toast.error('Format file harus JPEG atau PNG');
      return;
    }

    try {
      setLoading(true);
      const updatedProfile = await updateProfileImage(file);
      dispatch(setProfile(updatedProfile));
      toast.success('Foto profil berhasil diperbarui');
    } catch (error) {
      console.error(error);
      toast.error('Gagal memperbarui foto profil');
    } finally {
      setLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const fullName = profile ? `${profile.first_name} ${profile.last_name}` : '';
  const avatarSrc = profile?.profile_image ?? defaultAvatar;

  return (
    <Box sx={{ minHeight: '100vh', width: '100%', bgcolor: colors.white }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Box sx={{ position: 'relative' }}>
            <Avatar src={avatarSrc} sx={{ width: 120, height: 120 }} />
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
            />
            <IconButton
              size="small"
              sx={{
                position: 'absolute',
                right: 4,
                bottom: 4,
                bgcolor: colors.white,
                border: `1px solid ${colors.border}`,
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Edit fontSize="small" />
            </IconButton>
          </Box>
          <Typography variant="h4" sx={{ mt: 2, fontWeight: 800 }}>
            {fullName}
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 720, mx: 'auto' }} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography variant="body2" sx={{ mb: 1 }}>Email</Typography>
          <TextField
            fullWidth
            value={profile?.email || ''}
            disabled
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AlternateEmail sx={{ color: colors.textSecondary }} />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          <Typography variant="body2" sx={{ mb: 1 }}>Nama Depan</Typography>
          <TextField
            fullWidth
            {...register('first_name')}
            error={!!errors.first_name}
            helperText={errors.first_name?.message}
            disabled={!editing}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person sx={{ color: colors.textSecondary }} />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          <Typography variant="body2" sx={{ mb: 1 }}>Nama Belakang</Typography>
          <TextField
            fullWidth
            {...register('last_name')}
            error={!!errors.last_name}
            helperText={errors.last_name?.message}
            disabled={!editing}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person sx={{ color: colors.textSecondary }} />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 4 }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ bgcolor: colors.primary, '&:hover': { bgcolor: colors.primaryHover }, fontWeight: 'bold', py: 1.2 }}
            type={editing ? 'submit' : 'button'}
            disabled={loading}
            onClick={(e) => {
               if (!editing) {
                 e.preventDefault();
                 setEditing(true);
               }
            }}
          >
            {editing ? 'Simpan' : 'Edit Profil'}
          </Button>

          {!editing && (
            <Button
              fullWidth
              variant="outlined"
              sx={{ mt: 2, borderColor: colors.primary, color: colors.primary, fontWeight: 'bold', py: 1.2 }}
              onClick={() => setOpenLogoutDialog(true)}
            >
              Logout
            </Button>
          )}
        </Box>
      </Container>

      <Dialog open={openLogoutDialog} onClose={() => setOpenLogoutDialog(false)}>
        <DialogTitle>Konfirmasi Logout</DialogTitle>
        <DialogContent>
          <Typography>Apakah anda yakin ingin logout?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenLogoutDialog(false)} color="primary">
            Tidak
          </Button>
          <Button onClick={handleLogoutConfirm} color="error" autoFocus>
            Ya
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AccountPage;
