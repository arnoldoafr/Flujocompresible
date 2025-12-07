import React, { useState } from 'react';
import { SimulationParams, SimulationResult } from '../types';
import { getGeminiAnalysis } from '../services/geminiService';
import { Bot, RefreshCw, AlertCircle } from 'lucide-react';

interface AiAssistantProps {
  params: SimulationParams;
  result: SimulationResult;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ params, result }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const text = await getGeminiAnalysis(params, result);
    setAnalysis(text);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg p-6 mt-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Bot size={24} className="text-white" />
            </div>
            <div>
                <h3 className="text-lg font-bold">Asistente Gemini AI</h3>
                <p className="text-indigo-100 text-sm">Análisis experto de ingeniería</p>
            </div>
        </div>
        
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 rounded-lg font-medium hover:bg-indigo-50 transition-colors disabled:opacity-50 text-sm"
        >
          {loading ? <RefreshCw className="animate-spin" size={16} /> : <Bot size={16} />}
          {loading ? 'Analizando...' : 'Generar Análisis'}
        </button>
      </div>

      {analysis ? (
        <div className="mt-6 bg-white/10 rounded-lg p-4 backdrop-blur-sm border border-white/10 animate-fade-in">
          <div className="prose prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line">
            {analysis}
          </div>
        </div>
      ) : (
        <div className="mt-4 p-4 rounded-lg border border-white/20 bg-white/5 flex gap-3 items-center">
            <AlertCircle className="text-indigo-200" size={20} />
            <p className="text-sm text-indigo-100">
                Haz clic en "Generar Análisis" para obtener una evaluación técnica de estos resultados usando Gemini 2.5 Flash.
            </p>
        </div>
      )}
    </div>
  );
};