import { SimulationParams, SimulationResult } from '../types';

export const calculateCoolingPhysics = (params: SimulationParams): SimulationResult => {
  // 1. Calculate Volume of the Computer (cm3 -> m3)
  const volumeTotalCm3 = params.width * params.height * params.depth;
  const volumeTotalM3 = volumeTotalCm3 / 1_000_000;

  // 2. Calculate Volume of Air (remaining space)
  // "mitad del volumen lleno con componentes" implies (1 - fill) is air.
  const volumeAirM3 = volumeTotalM3 * (1 - params.fillPercentage);

  // 3. Flow Rate (Q)
  // Replaced "once every second" means frequency = exchangeRate
  const flowRate = volumeAirM3 * params.exchangeRate; // m3/s

  // 4. Fan Area (A)
  const radiusM = (params.fanDiameter / 2) / 100;
  const fanArea = Math.PI * Math.pow(radiusM, 2); // m2

  // 5. Air Velocity (v)
  // Q = v * A  =>  v = Q / A
  const airVelocity = flowRate / fanArea; // m/s

  // 6. Pressure Difference (Delta P)
  // Using Bernoulli/Dynamic Pressure approximation: Delta P = 0.5 * rho * v^2
  const deltaPressure = 0.5 * params.airDensity * Math.pow(airVelocity, 2); // Pascals (N/m2)

  // 7. Power (W)
  // Ideal Power = Delta P * Q
  const powerIdeal = deltaPressure * flowRate;

  // Actual Power = Ideal / Efficiency
  const powerActual = powerIdeal / params.efficiency;

  return {
    volumeTotalM3,
    volumeAirM3,
    flowRate,
    fanArea,
    airVelocity,
    deltaPressure,
    powerIdeal,
    powerActual
  };
};