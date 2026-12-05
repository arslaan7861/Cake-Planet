import { z } from 'zod';

export const CustomizerSchema = z.object({
  productId: z.string(),
  selectedWeightKg: z.number().min(0.5).max(10.0),
  isEggless: z.boolean().default(true),
  fondantInscription: z.string().max(35, 'Cake inscription must not exceed 35 characters').optional(),
  deliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be formatted as YYYY-MM-DD'),
  deliverySlot: z.string().min(1, 'Please select a valid delivery slot'),
  tierFlavorAdjustments: z.array(z.string()).optional(),
});

export type CustomizerInput = z.infer<typeof CustomizerSchema>;
