import { z } from 'zod';

export const FragileInspectionChecklistSchema = z.object({
  orderId: z.string().min(1),
  riderId: z.string().min(1),
  boxTamperSealIntact: z.literal(true, {
    errorMap: () => ({ message: 'Box tamper seal must be verified and intact' }),
  }),
  thermalBagChamberTempCelsius: z.number().min(10).max(18, {
    message: 'Chamber temperature must be between 10°C and 18°C',
  }),
  icePacksPresent: z.literal(true, {
    errorMap: () => ({ message: 'Dry ice gel cooling chambers must be verified' }),
  }),
  timberBaseLevelChecked: z.literal(true, {
    errorMap: () => ({ message: 'Cake carrier timber base must be secured horizontally' }),
  }),
  tiltAngleDegrees: z.number().max(5.0, {
    message: 'Carriage plate tilt must remain below 5.0 degrees',
  }),
  photoProofUrl: z.string().url().optional(),
});

export type FragileInspectionChecklistInput = z.infer<typeof FragileInspectionChecklistSchema>;
