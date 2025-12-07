import React, { useState, useEffect } from 'react';
import { DEFAULT_PARAMS, SimulationParams, SimulationResult } from './types';
import { calculateCoolingPhysics } from './utils/physics';
import { Controls } from './components/Controls';
import { ResultsPanel } from './components/ResultsPanel';
import { SystemVisualizer } from './components/SystemVisualizer';
import { SimulationCharts } from './components/SimulationCharts';
import { AiAssistant } from './components/AiAssistant';
import { Cpu } from 'lucide-react';

const App: React.FC = () => {
  const [params, setParams] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [results, setResults] = useState<SimulationResult>(calculateCoolingPhysics(DEFAULT_PARAMS));

  // Recalculate whenever params change
  useEffect(() => {
    const res = calculateCoolingPhysics(params);
    setResults(res);
  }, [params]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
                <Cpu size={24} className="text-white" />
            </div>
            <div>
                 <h1 className="text-xl font-bold text-gray-900 tracking-tight">TermoFlow Calc</h1>
                 <p className="text-xs text-gray-500">Simulador de Enfriamiento de Chasis</p>
            </div>
          </div>
          <div className="hidden sm:block">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                v1.0 React + Gemini
              </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Top Section: Key metrics */}
        <ResultsPanel results={results} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Controls (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
                <Controls params={params} setParams={setParams} />
                
                {/* Problem Description Card */}
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800">
                    <h4 className="font-bold mb-2">Problema Base:</h4>
                    <p className="opacity-90 leading-relaxed">
                        Enfriar una computadora (12x40x40 cm), mitad llena de componentes. 
                        Reemplazar el aire 1 vez/segundo por un agujero de 5cm. 
                        Eficiencia 30%.
                    </p>
                </div>
            </div>

            {/* Right Column: Visuals & Analysis (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
                
                {/* Visualizer and Charts Tabs or Stack */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <SystemVisualizer params={params} />
                    <SimulationCharts currentParams={params} />
                </div>

                {/* AI Assistant */}
                <AiAssistant params={params} result={results} />
            </div>
        </div>

      </main>
    </div>
  );
};

export default App;