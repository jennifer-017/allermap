import React, { useState } from 'react';

const regionalData = {
  'North': ['Parthenium Pollen', 'Wheat Gluten', 'Dairy Casein'],
  'South': ['Mango Sap', 'Coconut Oil Protein', 'Dust Mite Antigen'],
  'East': ['Rice Storage Protein', 'Mustard Seed Protein', 'Jute Fiber'],
  'West': ['Peanut Protein', 'Chickpea Protein', 'Banyan Pollen'],
};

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

export default RegionalAllergenMap;
