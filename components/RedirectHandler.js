import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

const RedirectHandler = () => {
  const { shortcode } = useParams();

  useEffect(() => {
    const fetchOriginalURL = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/shorten/${shortcode}`);
        const data = await response.json();

        if (data.originalUrl) {
          window.location.href = data.originalUrl;
        } else {
          alert('Invalid or expired shortened URL.');
        }
      } catch (error) {
        console.error('Redirect failed:', error);
        alert('Something went wrong while redirecting.');
      }
    };

    fetchOriginalURL();
  }, [shortcode]);

  return <p>Redirecting...</p>;
};

export default RedirectHandler;
