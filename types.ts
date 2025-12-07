export interface SimulationParams {
  width: number;       // cm
  height: number;      // cm
  depth: number;       // cm
  fillPercentage: number; // 0-1
  fanDiameter: number; // cm
  efficiency: number;  // 0-1
  airDensity: number;  // kg/m3
  exchangeRate: number; // times per second
}

export interface SimulationResult {
  volumeTotalM3: number;
  volumeAirM3: number;
  flowRate: number; // m3/s
  fanArea: number; // m2
  airVelocity: number; // m/s
  deltaPressure: number; // Pa
  powerIdeal: number; // Watts
  powerActual: number; // Watts
}

export const DEFAULT_PARAMS: SimulationParams = {
  width: 12,
  height: 40,
  depth: 40,
  fillPercentage: 0.5, // "mitad del volumen... lleno"
  fanDiameter: 5,
  efficiency: 0.30,
  airDensity: 1.20,
  exchangeRate: 1, // "una vez cada segundo"
};