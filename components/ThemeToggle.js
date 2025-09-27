import React, { useContext } from 'react';

const ThemeContext = React.createContext({ theme: 'light', toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full transition-colors bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
      aria-label="Toggle Dark/Light Mode"
    >
      {theme === 'light' ? '🌙' : '☀'}
    </button>
  );
};

export default ThemeToggle;
export { ThemeContext };
