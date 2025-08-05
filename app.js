import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppProvider } from './context/appContext';
import URLForm from './components/URLForms';
import URLList from './components/URLList';
import StatsPage from './components/StatsPage';
import RedirectHandler from './components/RedirectHandler'; 
import { Container, Button, Box } from '@mui/material';

const App = () => (
  <AppProvider>
    <Router>
      <Container>
        <Box my={2} display="flex" gap={2}>
          <Button component={Link} to="/">Shorten URLs</Button>
          <Button component={Link} to="/stats">Statistics</Button>
        </Box>

        <Routes>
          <Route path="/" element={<><URLForm /><URLList /></>} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/:shortcode" element={<RedirectHandler />} />
        </Routes>
      </Container>
    </Router>
  </AppProvider>
);

export default App;
