import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

const RedirectHandler = () => {
  const { shortcode } = useParams();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('shortened-urls')) || [];
    const match = data.find((entry) => entry.shortcode === shortcode);

    if (match) {
      window.location.href = match.longUrl;
    } else {
      alert("Short URL not found!");
    }
  }, [shortcode]);

  return <p>Redirecting...</p>;
};

export default RedirectHandler;
