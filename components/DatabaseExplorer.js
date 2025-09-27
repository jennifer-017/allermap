import React, { useState, useMemo } from 'react';

const mockAllergens = [
  { id: 1, name: 'Peanut Protein (Ara h 1)', region: 'West', family: 'Cupin', type: 'Food', risk: 0.95 },
  { id: 2, name: 'Mango Sap (Mangifera indica)', region: 'South', family: 'Resin', type: 'Environmental', risk: 0.78 },
  { id: 3, name: 'Rice Storage Protein', region: 'East', family: 'Prolamin', type: 'Food', risk: 0.62 },
  { id: 4, name: 'Parthenium Pollen', region: 'North', family: 'Asteraceae', type: 'Environmental', risk: 0.88 },
  { id: 5, name: 'Mustard Seed Protein', region: 'East', family: '2S Albumin', type: 'Food', risk: 0.91 },
  { id: 6, name: 'Dust Mite Antigen', region: 'South', family: 'Cysteine protease', type: 'Environmental', risk: 0.75 },
];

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

export default DatabaseExplorer;
