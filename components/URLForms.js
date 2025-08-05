import React, { useState, useContext } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { AppContext } from '../context/appContext';
import { shortenURL } from '../services/api';

const URLForm = () => {
  const [longUrl, setLongUrl] = useState('');
  const [validity, setValidity] = useState(30);
  const [shortcode, setShortcode] = useState('');
  const { setShortURLs } = useContext(AppContext);

  const handleSubmit = () => {
    if (!longUrl) return alert('Please enter a URL.');
    const newUrl = shortenURL({ longUrl, validity, shortcode });
    setShortURLs(prev => [...prev, newUrl]);
    setLongUrl('');
    setValidity(30);
    setShortcode('');
  };

  return (
    <Box display="flex" gap={2} mb={3}>
      <TextField label="Long URL" fullWidth value={longUrl} onChange={e => setLongUrl(e.target.value)} />
      <TextField label="Validity (min)" type="number" value={validity} onChange={e => setValidity(+e.target.value)} />
      <TextField label="Shortcode (optional)" value={shortcode} onChange={e => setShortcode(e.target.value)} />
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
    </Box>
  );
};

export default URLForm;
