import { z } from "zod";

export const userProfileSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").optional().or(z.literal("")),
  homeAirportIata: z.string().max(10, "Airport code too long").optional().or(z.literal("")),
  preferredCurrency: z.string().length(3, "Currency must be a 3-letter code (e.g. USD)"),
  phoneNumber: z.string().max(50, "Phone number too long").optional().or(z.literal("")),
});

export type UserProfileFormValues = z.infer<typeof userProfileSchema>;

export const priceAlertSchema = z.object({
  originIata: z.string().min(3, "Origin IATA required"),
  originCity: z.string().min(1, "Origin city required"),
  destinationIata: z.string().min(3, "Destination IATA required"),
  destinationCity: z.string().min(1, "Destination city required"),
  targetPrice: z.number().positive("Target price must be greater than 0"),
  frequency: z.enum(["INSTANT", "DAILY"]).default("INSTANT"),
});

export type PriceAlertFormValues = z.infer<typeof priceAlertSchema>;

export const travelerSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  passportNumber: z.string().min(5, "Valid passport number required"),
  passportCountry: z.string().min(2, "Issuing country is required"),
  expiryDate: z.string().min(1, "Passport expiry date is required"),
  isPrimary: z.boolean().default(false),
});

export type TravelerFormValues = z.infer<typeof travelerSchema>;

export const loyaltyCardSchema = z.object({
  programName: z.string().min(2, "Program name is required"),
  alliance: z.string().default("None"),
  memberNumber: z.string().min(3, "Membership number is required"),
  tier: z.string().default("Standard"),
});

export type LoyaltyCardFormValues = z.infer<typeof loyaltyCardSchema>;

