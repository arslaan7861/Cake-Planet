import { z } from 'zod';

export const CheckoutAddressSchema = z.object({
  recipientName: z.string().min(2, 'Recipient name is required'),
  recipientPhone: z.string().regex(/^\+?[1-9]\d{9,14}$/, 'Recipient phone number is invalid'),
  senderName: z.string().min(2, 'Sender name is required'),
  senderPhone: z.string().regex(/^\+?[1-9]\d{9,14}$/, 'Sender phone number is invalid'),
  addressLine: z.string().min(5, 'Delivery address is required'),
  city: z.string().min(2, 'City is required'),
  pincode: z.string().min(4, 'Pincode is required'),
  isSurpriseGift: z.boolean().default(false),
  giftMessage: z.string().max(250).optional(),
});

export type CheckoutAddressInput = z.infer<typeof CheckoutAddressSchema>;
