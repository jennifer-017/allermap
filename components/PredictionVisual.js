import React from 'react';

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

export default PredictionVisual;
