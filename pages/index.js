import React, { useState } from 'react';
import Head from 'next/head';
import AllergenPredictionTool from '../components/AllergenPredictionTool';
import RegionalAllergenMap from '../components/RegionalAllergenMap';
import DatabaseExplorer from '../components/DatabaseExplorer';
import ThemeToggle, { ThemeContext } from '../components/ThemeToggle';

const AllerMapIndia = () => {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme}>
        <Head>
          <title>AllerMap-India</title>
        </Head>

        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
              <h1 className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">🌐 AllerMap-India</h1>
              <nav className="flex space-x-4 items-center">
                <ThemeToggle />
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
            <section><AllergenPredictionTool /></section>
            <section><RegionalAllergenMap /></section>
            <section><DatabaseExplorer /></section>
          </main>
        </div>
      </div>
    </ThemeContext.Provider>
  );
};

export default AllerMapIndia;
