const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const urlDatabase = {}; 

app.post('/api/shorten', (req, res) => {
  const { originalUrl } = req.body;
  const shortCode = nanoid(6);
  urlDatabase[shortCode] = originalUrl;
  res.json({ shortUrl: `http://localhost:3000/${shortCode}` });
});

app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const originalUrl = urlDatabase[shortCode];
  if (originalUrl) {
    res.redirect(originalUrl);
  } else {
    res.status(404).send('URL not found');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
