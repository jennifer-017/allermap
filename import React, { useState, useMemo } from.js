import React, { useState, useMemo } from 'react';
import Head from 'next/head';

// --- 1. MOCK DATA SIMULATION ---
const mockAllergens = [
  { id: 1, name: 'Peanut Protein (Ara h 1)', region: 'West', family: 'Cupin', type: 'Food', risk: 0.95 },
  { id: 2, name: 'Mango Sap (Mangifera indica)', region: 'South', family: 'Resin', type: 'Environmental', risk: 0.78 },
  { id: 3, name: 'Rice Storage Protein', region: 'East', family: 'Prolamin', type: 'Food', risk: 0.62 },
  { id: 4, name: 'Parthenium Pollen', region: 'North', family: 'Asteraceae', type: 'Environmental', risk: 0.88 },
  { id: 5, name: 'Mustard Seed Protein', region: 'East', family: '2S Albumin', type: 'Food', risk: 0.91 },
  { id: 6, name: 'Dust Mite Antigen', region: 'South', family: 'Cysteine protease', type: 'Environmental', risk: 0.75 },
];

const regionalData = {
  'North': ['Parthenium Pollen', 'Wheat Gluten', 'Dairy Casein'],
  'South': ['Mango Sap', 'Coconut Oil Protein', 'Dust Mite Antigen'],
  'East': ['Rice Storage Protein', 'Mustard Seed Protein', 'Jute Fiber'],
  'West': ['Peanut Protein', 'Chickpea Protein', 'Banyan Pollen'],
};

// --- 2. THEME CONTEXT ---
const ThemeContext = React.createContext({
  theme: 'light',
  toggleTheme: () => {},
});

const useTheme = () => React.useContext(ThemeContext);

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

// --- 3. PREDICTION VISUAL ---
const PredictionVisual = ({ score }) => (
  <div className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-inner mt-4 relative">
    <h4 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">
      Allergenicity Heatmap (Simulated)
    </h4>
    <div className="h-24 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded w-full relative">
      <div
        className="w-full h-8 rounded"
        style={{
          background: `linear-gradient(to right, #4CAF50 ${score * 100}%, #F44336 ${score * 100}%)`,
        }}
      ></div>
      <span className="absolute text-sm font-bold text-white mix-blend-difference">
        Risk: {(score * 100).toFixed(0)}%
      </span>
    </div>
    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
      *Visualization based on linear B-cell epitope prediction model score.
    </p>
  </div>
);

// --- 4. ALLERGEN PREDICTION TOOL ---
const AllergenPredictionTool = () => {
  const [input, setInput] = useState('');
  const [prediction, setPrediction] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim().length < 10) return;

    setTimeout(() => {
      const score = Math.random() * 0.4 + 0.5; // 0.5–0.9
      setPrediction({
        score,
        class: score > 0.8 ? 'High Risk (Immunoglobulin-E Binding)' : 'Moderate Risk (Homology Match)',
        references: 'WHO/IUIS Allergen Nomenclature database, FASTA Alignment (85% identity)',
      });
    }, 500);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
      <h3 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-400">
        Protein Allergen Prediction Tool
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste FASTA sequence, or enter protein name/gene ID..."
          rows={5}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />
        <button
          type="submit"
          disabled={input.trim().length < 10}
          className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-150 disabled:opacity-50"
        >
          Analyze Protein Sequence
        </button>
      </form>
      {prediction && (
        <div className="mt-6 p-4 border-t border-gray-200 dark:border-gray-600 space-y-3">
          <p className="text-lg font-medium text-gray-900 dark:text-gray-50">
            Probability Score: <span className="font-bold text-red-500 dark:text-red-400">{(prediction.score * 100).toFixed(1)}%</span>
          </p>
          <p className="text-md text-gray-700 dark:text-gray-300">
            Allergen Class: <span className="font-medium">{prediction.class}</span>
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            References: {prediction.references}
          </p>
          <PredictionVisual score={prediction.score} />
        </div>
      )}
    </div>
  );
};

// --- 5. REGIONAL MAP ---
const RegionalAllergenMap = () => {
  const [selectedRegion, setSelectedRegion] = useState('South');
  const allergens = regionalData[selectedRegion] || [];

  const IndiaMapSVG = () => (
    <svg viewBox="0 0 500 500" className="w-full h-auto cursor-pointer" xmlns="http://www.w3.org/2000/svg">
      <rect onClick={() => setSelectedRegion('North')} fill={selectedRegion === 'North' ? 'rgba(239,68,68,0.7)' : '#3b82f6'} x="180" y="50" width="140" height="150" rx="10" opacity="0.8" className="transition-all hover:opacity-100"/>
      <rect onClick={() => setSelectedRegion('West')} fill={selectedRegion === 'West' ? 'rgba(239,68,68,0.7)' : '#10b981'} x="100" y="200" width="100" height="150" rx="10" opacity="0.8" className="transition-all hover:opacity-100"/>
      <rect onClick={() => setSelectedRegion('East')} fill={selectedRegion === 'East' ? 'rgba(239,68,68,0.7)' : '#f59e0b'} x="300" y="200" width="100" height="150" rx="10" opacity="0.8" className="transition-all hover:opacity-100"/>
      <rect onClick={() => setSelectedRegion('South')} fill={selectedRegion === 'South' ? 'rgba(239,68,68,0.7)' : '#8b5cf6'} x="200" y="350" width="100" height="120" rx="10" opacity="0.8" className="transition-all hover:opacity-100"/>
      <text x="250" y="130" fontSize="20" textAnchor="middle" fill="#fff" pointerEvents="none">North</text>
      <text x="150" y="275" fontSize="20" textAnchor="middle" fill="#fff" pointerEvents="none">West</text>
      <text x="350" y="275" fontSize="20" textAnchor="middle" fill="#fff" pointerEvents="none">East</text>
      <text x="250" y="410" fontSize="20" textAnchor="middle" fill="#fff" pointerEvents="none">South</text>
    </svg>
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg grid md:grid-cols-2 gap-6">
      <div>
        <h3 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-400">Regional Allergen Map 🇮🇳</h3>
        <p className="mb-4 text-gray-700 dark:text-gray-300">Click a region to view top reported allergens.</p>
        <IndiaMapSVG />
      </div>
      <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <h4 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-50">Top Allergens in {selectedRegion}</h4>
        <ul className="list-disc list-inside space-y-2">
          {allergens.map((allergen, index) => (
            <li key={index} className="text-gray-700 dark:text-gray-300 font-medium">{allergen}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// --- 6. DATABASE EXPLORER ---
const DatabaseExplorer = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAllergens = useMemo(() => {
    return mockAllergens.filter(a =>
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
      <h3 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-400">Database Explorer</h3>
      <input
        type="text"
        placeholder="Search by protein name, region, or type..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-3 mb-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      />
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Protein Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Region</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Risk Score</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredAllergens.map((allergen) => (
              <tr key={allergen.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">{allergen.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{allergen.region}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{allergen.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold" style={{ color: allergen.risk > 0.8 ? '#EF4444' : '#10B981' }}>
                  {(allergen.risk * 100).toFixed(0)}%
                </td>
              </tr>
            ))}
            {filteredAllergens.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500 dark:text-gray-400 italic">
                  No allergens match your search criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- 7. MAIN PAGE ---
const AllerMapIndia = () => {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme}>
        <Head>
          <title>AllerMap-India: Mapping Allergens for a Healthier India</title>
          <meta name="description" content="Bioinformatics platform to predict and map allergens in Indian food and environment." />
        </Head>

        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
              <h1 className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">🌐 AllerMap-India</h1>
              <nav className="flex space-x-4 items-center">
                <a href="#tools" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">Tools</a>
                <a href="#map" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">Map</a>
                <a href="#database" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">Data</a>
                <ThemeToggle />
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-150">
                  Login / Signup
                </button>
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
            <section className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-2xl">
              <h2 className="text-5xl font-extrabold mb-4 text-gray-900 dark:text-gray-100">Mapping Allergens for a Healthier India</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Bioinformatics-driven platform to predict and map allergens in food and environment.
              </p>
            </section>

            <section id="tools"><AllergenPredictionTool /></section>
            <section id="map"><RegionalAllergenMap /></section>
            <section id="database"><DatabaseExplorer /></section>
          </main>
        </div>
      </div>
    </ThemeContext.Provider>
  );
};

export default AllerMapIndia;
