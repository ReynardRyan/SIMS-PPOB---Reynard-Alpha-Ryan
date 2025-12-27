import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, Skeleton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { services, ServiceItem } from '../services/services';
import { colors } from '../constants/colors';

const Services = () => {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await services();
        setItems(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleServiceClick = (item: ServiceItem) => {
    navigate('/payment', { state: { service: item } });
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Grid container spacing={2}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Grid key={i} size={{ xl: 1, lg: 2, md: 3, sm: 4, xs: 6 }}>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: colors.white }}>
                  <Skeleton variant="rounded" width={48} height={48} />
                  <Skeleton width="60%" sx={{ mt: 1 }} />
                </Box>
              </Grid>
            ))
          : items.map((item) => (
              <Grid key={item.service_code} size={{ xl: 1, lg: 2, md: 3, sm: 4, xs: 6 }}>
                <Box
                  onClick={() => handleServiceClick(item)}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1,
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={item.service_icon}
                    alt={item.service_name}
                    sx={{ width: 48, height: 48, objectFit: 'contain' }}
                  />
                  <Typography variant="body2" sx={{ fontWeight: 600, textAlign: 'center' }}>
                    {item.service_name}
                  </Typography>
                </Box>
              </Grid>
            ))}
      </Grid>
    </Box>
  );
};

export default Services;

