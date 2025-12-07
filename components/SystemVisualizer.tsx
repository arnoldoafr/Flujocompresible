import React from 'react';
import { SimulationParams } from '../types';

interface SystemVisualizerProps {
  params: SimulationParams;
}

export const SystemVisualizer: React.FC<SystemVisualizerProps> = ({ params }) => {
  // Normalize dimensions for SVG scaling (max viewbox 300x300)
  const maxDim = Math.max(params.width, params.height, params.depth);
  const scale = 200 / maxDim;
  
  const w = params.width * scale;
  const h = params.height * scale;
  const d = params.depth * scale * 0.5; // Foreshortening for simple 3D effect

  // Fan size relative to back panel (width x height)
  // Assuming fan is on the back panel (w x h)
  const fanDiameterScaled = params.fanDiameter * scale;
  
  return (
    <div className="bg-slate-900 rounded-xl p-8 flex items-center justify-center relative overflow-hidden h-96">
      <div className="absolute top-4 left-4 text-slate-400 text-xs font-mono">
        VISTA TRASERA ESQUEMÁTICA
      </div>
      
      {/* Dynamic SVG */}
      <svg width="300" height="300" viewBox="-100 -100 500 500" className="drop-shadow-2xl">
        <defs>
          <linearGradient id="caseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
           <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
          </pattern>
        </defs>

        {/* 3D Box Representation */}
        
        {/* Back Face (Inner) */}
        <rect x={d} y={d} width={w} height={h} fill="#0f172a" stroke="#475569" strokeWidth="2" />
        
        {/* Components Volume Representation (Fill) */}
        <rect 
            x={d} 
            y={d + h * (1 - params.fillPercentage)} 
            width={w} 
            height={h * params.fillPercentage} 
            fill="rgba(16, 185, 129, 0.2)" 
            stroke="none"
        />

        {/* Side Face (Left) */}
        <path d={`M0,0 L${d},${d} L${d},${d+h} L0,${h} Z`} fill="#334155" stroke="#475569" strokeWidth="1" opacity="0.8"/>
        
        {/* Top Face */}
        <path d={`M0,0 L${w},0 L${w+d},${d} L${d},${d} Z`} fill="#475569" stroke="#64748b" strokeWidth="1" opacity="0.8"/>

        {/* Front Face (Actually the back panel where fan is mounted for this view) */}
        <rect x="0" y="0" width={w} height={h} fill="url(#caseGradient)" stroke="#94a3b8" strokeWidth="2" opacity="0.9" />

        {/* The Fan Hole */}
        <circle 
            cx={w/2} 
            cy={h/3} 
            r={fanDiameterScaled / 2} 
            fill="#0f172a" 
            stroke="#3b82f6" 
            strokeWidth="2" 
            strokeDasharray="4 2"
        />

        {/* Fan Blades (Animated) */}
        <g transform={`translate(${w/2}, ${h/3})`}>
            <g className="animate-[spin_0.5s_linear_infinite] origin-center">
                 <path d={`M0,0 L${fanDiameterScaled/2},0 A${fanDiameterScaled/2},${fanDiameterScaled/2} 0 0,1 0,${fanDiameterScaled/2} Z`} fill="#3b82f6" opacity="0.6" />
                 <path d={`M0,0 L-${fanDiameterScaled/2},0 A${fanDiameterScaled/2},${fanDiameterScaled/2} 0 0,1 0,-${fanDiameterScaled/2} Z`} fill="#3b82f6" opacity="0.6" />
                 <circle r={fanDiameterScaled * 0.15} fill="#1d4ed8" />
            </g>
        </g>

        {/* Airflow arrows */}
        <g transform={`translate(${w/2}, ${h/3})`} className="text-white">
            <path d={`M0,0 L0,${-fanDiameterScaled}`} stroke="white" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" opacity="0.5"/>
             <circle r={fanDiameterScaled * 0.6} fill="none" stroke="cyan" strokeWidth="1" opacity="0.3" className="animate-ping" />
        </g>
        
        {/* Labels */}
        <text x={w/2} y={h + 20} textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="monospace">{params.width}cm</text>
        <text x={-15} y={h/2} textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="monospace" transform={`rotate(-90, -15, ${h/2})`}>{params.height}cm</text>

      </svg>
      
      <div className="absolute bottom-4 right-4 text-right">
        <p className="text-emerald-400 text-sm font-bold">Volumen Ocupado: {(params.fillPercentage * 100).toFixed(0)}%</p>
        <p className="text-blue-400 text-sm font-bold">Diámetro Fan: {params.fanDiameter} cm</p>
      </div>
    </div>
  );
};