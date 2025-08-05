import React from 'react';
import { getAllShortURLs } from '../services/api';
import { Card, Typography, Box } from '@mui/material';

const StatsPage = () => {
  const data = getAllShortURLs();

  return (
    <Box>
      {data.map(url => (
        <Card key={url.id} sx={{ mb: 2, p: 2 }}>
          <Typography variant="h6">{url.shortUrl}</Typography>
          <Typography>Created: {new Date(url.createdAt).toLocaleString()}</Typography>
          <Typography>Expires: {new Date(url.expiry).toLocaleString()}</Typography>
          <Typography>Clicks: {url.clicks.length}</Typography>
          {url.clicks.map((click, i) => (
            <Typography key={i} fontSize="small">
              [{i + 1}] {click.time} | Source: {click.source} | Location: {click.location}
            </Typography>
          ))}
        </Card>
      ))}
    </Box>
  );
};

export default StatsPage;
