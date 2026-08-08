import React, { createContext, useContext, useState } from 'react';

const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const [currentLevel, setCurrentLevel] = useState('beginner');

  return (
    <LearningContext.Provider value={{ currentLevel, setCurrentLevel }}>
      {children}
    </LearningContext.Provider>
  );
}

export function useLearningContext() {
  return useContext(LearningContext);
}
