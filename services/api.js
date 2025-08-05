import { v4 as uuidv4 } from 'uuid';

const storageKey = 'shortURLs';

export const shortenURL = ({ longUrl, validity = 30, shortcode }) => {
  const all = JSON.parse(localStorage.getItem(storageKey)) || [];
  const code = shortcode || uuidv4().slice(0, 6);
  const createdAt = Date.now();
  const expiry = createdAt + validity * 60000;

  const newEntry = {
    id: uuidv4(),
    longUrl,
    shortUrl: `http://localhost:3000/${code}`,
    shortcode: code,
    createdAt,
    expiry,
    clicks: [],
  };

  all.push(newEntry);
  localStorage.setItem(storageKey, JSON.stringify(all));
  return newEntry;
};

export const getAllShortURLs = () => {
  return JSON.parse(localStorage.getItem(storageKey)) || [];
};

export const logClick = (code, source = "direct", location = "unknown") => {
  const data = getAllShortURLs();
  const updated = data.map(item => {
    if (item.shortcode === code) {
      item.clicks.push({
        time: new Date().toISOString(),
        source,
        location,
      });
    }
    return item;
  });
  localStorage.setItem(storageKey, JSON.stringify(updated));
};
