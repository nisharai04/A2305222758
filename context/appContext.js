import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [shortURLs, setShortURLs] = useState([]);

  return (
    <AppContext.Provider value={{ shortURLs, setShortURLs }}>
      {children}
    </AppContext.Provider>
  );
};
