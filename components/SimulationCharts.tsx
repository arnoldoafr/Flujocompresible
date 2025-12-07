import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Label
} from 'recharts';
import { SimulationParams } from '../types';
import { calculateCoolingPhysics } from '../utils/physics';

interface SimulationChartsProps {
  currentParams: SimulationParams;
}

export const SimulationCharts: React.FC<SimulationChartsProps> = ({ currentParams }) => {
  // Generate data points for Fan Diameter vs Power
  const data = [];
  for (let d = 3; d <= 12; d += 0.5) {
    const tempParams = { ...currentParams, fanDiameter: d };
    const res = calculateCoolingPhysics(tempParams);
    data.push({
      diameter: d,
      power: res.powerActual,
      pressure: res.deltaPressure
    });
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 h-96">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Análisis de Sensibilidad: Diámetro vs Potencia</h3>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="diameter" 
              label={{ value: 'Diámetro (cm)', position: 'insideBottom', offset: -10 }} 
              stroke="#6b7280"
            />
            <YAxis 
              yAxisId="left" 
              label={{ value: 'Potencia (W)', angle: -90, position: 'insideLeft' }} 
              stroke="#2563eb"
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              label={{ value: 'Presión (Pa)', angle: 90, position: 'insideRight' }} 
              stroke="#10b981"
            />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="power" 
              stroke="#2563eb" 
              strokeWidth={2}
              name="Potencia (W)"
              dot={false}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="pressure" 
              stroke="#10b981" 
              strokeWidth={2}
              name="Presión (Pa)"
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};