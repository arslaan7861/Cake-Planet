import { CustomizerInput } from '../../schemas/customizer.schema';

export function calculateCustomizerPrice(basePrice: number, weightKg: number): number {
  return Math.round(basePrice * (weightKg / 0.5));
}

export * from '../../schemas/customizer.schema';
