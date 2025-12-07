import { GoogleGenAI } from "@google/genai";
import { SimulationParams, SimulationResult } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiAnalysis = async (
  params: SimulationParams,
  result: SimulationResult
): Promise<string> => {
  if (!apiKey) {
    return "API Key no configurada. Configure process.env.API_KEY para usar el asistente IA.";
  }

  try {
    const prompt = `
      Actúa como un ingeniero experto en termodinámica y mecánica de fluidos.
      Analiza los siguientes resultados de cálculo para un sistema de enfriamiento de computadora:

      Datos de Entrada:
      - Dimensiones: ${params.width}x${params.height}x${params.depth} cm
      - Diámetro ventilador: ${params.fanDiameter} cm
      - Eficiencia motor: ${(params.efficiency * 100).toFixed(0)}%
      - Densidad aire: ${params.airDensity} kg/m³

      Resultados Calculados:
      - Caudal Volumétrico: ${result.flowRate.toFixed(4)} m³/s
      - Velocidad de salida: ${result.airVelocity.toFixed(2)} m/s
      - Diferencia de Presión (Inciso b): ${result.deltaPressure.toFixed(2)} Pa
      - Potencia Requerida (Inciso a): ${result.powerActual.toFixed(4)} Watts

      Por favor proporciona:
      1. Una breve validación de si estos valores son realistas para un ventilador de PC.
      2. Una explicación intuitiva de por qué se requiere esta potencia específica (relación entre velocidad del aire y presión).
      3. Una recomendación técnica breve.

      Mantén la respuesta concisa (máximo 3 párrafos).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No se pudo generar el análisis.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Hubo un error al contactar al asistente inteligente. Por favor intente más tarde.";
  }
};