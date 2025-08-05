import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/appContext';
import { getAllShortURLs } from '../services/api';
import { Box, Card, Typography } from '@mui/material';

const URLList = () => {
  const { shortURLs, setShortURLs } = useContext(AppContext);

  useEffect(() => {
    setShortURLs(getAllShortURLs());
  }, []);

  return (
    <Box>
      {shortURLs.map(url => (
        <Card key={url.id} sx={{ mb: 2, p: 2 }}>
          <Typography><strong>Short:</strong> <a href={url.shortUrl}>{url.shortUrl}</a></Typography>
          <Typography><strong>Long:</strong> {url.longUrl}</Typography>
          <Typography><strong>Expires:</strong> {new Date(url.expiry).toLocaleString()}</Typography>
        </Card>
      ))}
    </Box>
  );
};

export default URLList;
