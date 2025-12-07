import React from 'react';
import { SimulationParams } from '../types';

interface ControlsProps {
  params: SimulationParams;
  setParams: React.Dispatch<React.SetStateAction<SimulationParams>>;
}

export const Controls: React.FC<ControlsProps> = ({ params, setParams }) => {
  const handleChange = (key: keyof SimulationParams, value: number) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Parámetros del Sistema</h3>
      
      <div className="space-y-5">
        
        {/* Dimensions Group */}
        <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">Dimensiones de Gabinete (cm)</label>
            <div className="grid grid-cols-3 gap-2">
                <div>
                    <span className="text-xs text-gray-400">Ancho</span>
                    <input 
                        type="number" 
                        value={params.width}
                        onChange={(e) => handleChange('width', Number(e.target.value))}
                        className="w-full mt-1 p-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                <div>
                    <span className="text-xs text-gray-400">Alto</span>
                    <input 
                        type="number" 
                        value={params.height}
                        onChange={(e) => handleChange('height', Number(e.target.value))}
                        className="w-full mt-1 p-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                <div>
                    <span className="text-xs text-gray-400">Fondo</span>
                    <input 
                        type="number" 
                        value={params.depth}
                        onChange={(e) => handleChange('depth', Number(e.target.value))}
                        className="w-full mt-1 p-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            </div>
        </div>

        {/* Fan Specs */}
        <div>
             <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">Especificaciones del Ventilador</label>
             <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Diámetro Agujero</span>
                    <span className="font-medium">{params.fanDiameter} cm</span>
                </div>
                <input 
                    type="range" 
                    min="2" max="15" step="0.5"
                    value={params.fanDiameter}
                    onChange={(e) => handleChange('fanDiameter', Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
             </div>

             <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Eficiencia Motor</span>
                    <span className="font-medium">{(params.efficiency * 100).toFixed(0)}%</span>
                </div>
                <input 
                    type="range" 
                    min="0.1" max="1.0" step="0.05"
                    value={params.efficiency}
                    onChange={(e) => handleChange('efficiency', Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
             </div>
        </div>

        {/* Environment */}
        <div>
             <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">Condiciones</label>
             <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Llenado de Componentes</span>
                    <span className="font-medium">{(params.fillPercentage * 100).toFixed(0)}%</span>
                </div>
                <input 
                    type="range" 
                    min="0" max="0.9" step="0.1"
                    value={params.fillPercentage}
                    onChange={(e) => handleChange('fillPercentage', Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
             </div>
             
             <div className="grid grid-cols-2 gap-2">
                <div>
                     <span className="text-xs text-gray-400">Cambios/seg</span>
                     <input 
                        type="number" 
                        step="0.1"
                        value={params.exchangeRate}
                        onChange={(e) => handleChange('exchangeRate', Number(e.target.value))}
                        className="w-full mt-1 p-2 border rounded-md text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
                <div>
                     <span className="text-xs text-gray-400">Densidad Aire (kg/m³)</span>
                     <input 
                        type="number" 
                        step="0.01"
                        value={params.airDensity}
                        onChange={(e) => handleChange('airDensity', Number(e.target.value))}
                        className="w-full mt-1 p-2 border rounded-md text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
             </div>
        </div>

      </div>
    </div>
  );
};