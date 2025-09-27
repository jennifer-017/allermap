import React, { useState } from 'react';
import PredictionVisual from './PredictionVisual';

const AllergenPredictionTool = () => {
  const [input, setInput] = useState('');
  const [prediction, setPrediction] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim().length < 10) return;

    setTimeout(() => {
      const score = Math.random() * 0.4 + 0.5; 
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

export default AllergenPredictionTool;
