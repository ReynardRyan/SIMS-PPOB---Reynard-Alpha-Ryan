import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import defaultAvatar from '../assets/Profile Photo.png';

type Props = {
  name: string;
  avatarSrc?: string;
};

const ProfileCard = ({ name, avatarSrc }: Props) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', height: '100%' }}>
      <Avatar
        src={avatarSrc ?? defaultAvatar}
        alt={name}
        sx={{ width: 72, height: 72, mb: 2 }}
      />
      <Typography variant="h6" color="text.secondary" fontWeight="normal">
        Selamat datang,
      </Typography>
      <Typography variant="h4" fontWeight="bold">
        {name}
      </Typography>
    </Box>
  );
};

export default ProfileCard;
