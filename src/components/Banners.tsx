import React, { useEffect, useState } from 'react';
import { Box, Typography, Skeleton } from '@mui/material';
import { banners, BannerItem } from '../services/banner';


const Banners = () => {
  const [items, setItems] = useState<BannerItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const data = await banners();
        setItems(data);
      } finally {
        setLoading(false);
      }
    };
    loadBanners();
  }, []);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
        Temukan promo menarik
      </Typography>
      {loading ? (
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            overflowX: 'auto',
            pb: 1,
          }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" width={320} height={140} />
          ))}
        </Box>
      ) : (
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            overflowX: 'auto',
            pb: 1,
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-thumb': { bgcolor: '#ddd', borderRadius: 4 },
          }}
        >
          {items.map((banner) => (
            <Box
              key={banner.banner_name}
              sx={{
                minWidth: 320,
                borderRadius: 3,
                overflow: 'hidden',
                bgcolor: '#f2f2f2',
                scrollSnapAlign: 'start',
              }}
            >
              <Box
                component="img"
                src={banner.banner_image}
                alt={banner.banner_name}
                sx={{
                  width: '100%',
                  height: 140,
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Banners;
