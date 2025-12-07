import React from 'react';
import { SimulationResult } from '../types';
import { Wind, Zap, Gauge, Box } from 'lucide-react';

interface ResultsPanelProps {
  results: SimulationResult;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ results }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Power Card (The main answer part A) */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Zap size={64} className="text-blue-600" />
        </div>
        <h3 className="text-sm font-medium text-blue-800 uppercase tracking-wide">Potencia Requerida (a)</h3>
        <p className="mt-2 text-3xl font-bold text-blue-900">
          {results.powerActual.toFixed(4)} <span className="text-lg font-normal">W</span>
        </p>
        <p className="text-xs text-blue-600 mt-1">
          Ideal: {results.powerIdeal.toFixed(4)} W
        </p>
      </div>

      {/* Pressure Card (The main answer part B) */}
      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-xl border border-emerald-200 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Gauge size={64} className="text-emerald-600" />
        </div>
        <h3 className="text-sm font-medium text-emerald-800 uppercase tracking-wide">Dif. de Presión (b)</h3>
        <p className="mt-2 text-3xl font-bold text-emerald-900">
          {results.deltaPressure.toFixed(2)} <span className="text-lg font-normal">Pa</span>
        </p>
        <p className="text-xs text-emerald-600 mt-1">
          Dinámica de salida
        </p>
      </div>

      {/* Velocity Card */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Wind size={48} />
        </div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Velocidad del Aire</h3>
        <p className="mt-2 text-2xl font-semibold text-gray-900">
          {results.airVelocity.toFixed(2)} <span className="text-sm font-normal">m/s</span>
        </p>
        <p className="text-xs text-gray-400 mt-1">
          En salida de ventilador
        </p>
      </div>

      {/* Volume Flow Card */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4 opacity-5">
          <Box size={48} />
        </div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Caudal</h3>
        <p className="mt-2 text-2xl font-semibold text-gray-900">
          {results.flowRate.toFixed(4)} <span className="text-sm font-normal">m³/s</span>
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Volumen aire: {results.volumeAirM3.toFixed(4)} m³
        </p>
      </div>
    </div>
  );
};