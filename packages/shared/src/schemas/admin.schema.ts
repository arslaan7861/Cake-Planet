import { z } from 'zod';

export const CityPricingRuleSchema = z.object({
  city: z.string().min(2),
  baseCurrency: z.enum(['INR', 'AED', 'GBP']),
  midnightDeliverySurcharge: z.number().nonnegative(),
  express45MinSurcharge: z.number().nonnegative(),
  isHubOperational: z.boolean().default(true),
});

export const PartnerBakeryOnboardSchema = z.object({
  name: z.string().min(3),
  city: z.string().min(2),
  contactEmail: z.string().email(),
  contactPhone: z.string().min(10),
  fssaiNumber: z.string().min(14).max(14),
  coldChainAudited: z.boolean().default(true),
});

export type CityPricingRuleInput = z.infer<typeof CityPricingRuleSchema>;
export type PartnerBakeryOnboardInput = z.infer<typeof PartnerBakeryOnboardSchema>;
