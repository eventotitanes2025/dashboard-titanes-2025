import { useState } from 'react';
import { formatNumber, formatCurrency } from './lib/utils';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Dashboard TITANES 🚀
        </h1>
        <p className="text-gray-600 mb-6">
          Setup completado exitosamente
        </p>
        
        <div className="space-y-4">
          <div className="bg-primary/10 rounded-lg p-4">
            <p className="text-sm text-gray-600">Clicks</p>
            <p className="text-2xl font-bold text-primary">
              {formatNumber(count)}
            </p>
          </div>
          
          <div className="bg-secondary/10 rounded-lg p-4">
            <p className="text-sm text-gray-600">Revenue</p>
            <p className="text-2xl font-bold text-secondary">
              {formatCurrency(count * 997)}
            </p>
          </div>
          
          <button
            onClick={() => setCount(count + 1)}
            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Simular Conversión
          </button>
        </div>
        
        <p className="text-xs text-gray-400 mt-6 text-center">
          Vite + React + TypeScript + Tailwind ✅
        </p>
      </div>
    </div>
  );
}

export default App;