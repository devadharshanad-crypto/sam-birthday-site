import React from 'react';
import { BirthdayExperience } from './components/BirthdayExperience/BirthdayExperience';
import { ThemeProvider } from './context/ThemeContext';

const AppContent: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-[#faf7f2] dark:bg-[#08070d] font-sans antialiased text-[#2c2523] dark:text-[#f3f4f6] selection:bg-rose-200 dark:selection:bg-rose-900 selection:text-rose-900 dark:selection:text-rose-100 transition-colors duration-500">
      <div className="w-full min-h-screen">
        <BirthdayExperience />
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
