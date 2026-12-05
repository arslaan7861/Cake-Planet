/**
 * TypeScript types for Account, Saved Flights, Price Alerts, and Companion Travelers.
 * Aligns strictly with backend CamelModel responses.
 */

export interface UserProfileResponse {
  userId: number;
  email: string;
  fullName?: string | null;
  homeAirportIata?: string | null;
  preferredCurrency: string;
  phoneNumber?: string | null;
  isVerified: boolean;
  updatedAt?: string | null;
}

export interface UserProfileUpdateRequest {
  fullName?: string | null;
  homeAirportIata?: string | null;
  preferredCurrency?: string | null;
  phoneNumber?: string | null;
}

export interface SavedFlightPlace {
  iata: string;
  cityName: string;
}

export interface SavedFlightResponse {
  id: string;
  origin: SavedFlightPlace;
  destination: SavedFlightPlace;
  departureDate: string;
  carrierName: string;
  priceWhenSaved: number;
  currentPrice: number;
  isDirect: boolean;
  duration: string;
  createdAt: string;
}

export interface CreateSavedFlightRequest {
  itineraryId: string;
  originIata: string;
  originCity: string;
  destinationIata: string;
  destinationCity: string;
  departureDate: string;
  carrierName: string;
  priceWhenSaved: number;
  currentPrice?: number | null;
  isDirect?: boolean;
  duration: string;
}

export interface PriceAlertPlace {
  iata: string;
  cityName: string;
}

export interface PriceAlertResponse {
  id: string;
  origin: PriceAlertPlace;
  destination: PriceAlertPlace;
  targetPrice: number;
  currentLowestPrice: number;
  frequency: "INSTANT" | "DAILY";
  isActive: boolean;
  createdAt: string;
}

export interface CreatePriceAlertRequest {
  originIata: string;
  originCity: string;
  destinationIata: string;
  destinationCity: string;
  targetPrice: number;
  currentLowestPrice?: number | null;
  frequency?: "INSTANT" | "DAILY";
}

export interface UpdatePriceAlertRequest {
  targetPrice?: number | null;
  frequency?: "INSTANT" | "DAILY" | null;
  isActive?: boolean | null;
}

export interface SavedTravelerResponse {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  passportNumber: string;
  passportCountry: string;
  expiryDate: string;
  isPrimary: boolean;
  createdAt: string;
}

export interface CreateTravelerRequest {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  passportNumber: string;
  passportCountry: string;
  expiryDate: string;
  isPrimary?: boolean;
}

export interface UpdateTravelerRequest {
  firstName?: string | null;
  lastName?: string | null;
  dateOfBirth?: string | null;
  passportNumber?: string | null;
  passportCountry?: string | null;
  expiryDate?: string | null;
  isPrimary?: boolean | null;
}

export interface LoyaltyCard {
  id: string;
  programName: string;
  alliance: string;
  memberNumber: string;
  tier: string;
  createdAt: string;
}

export interface CreateLoyaltyCardPayload {
  programName: string;
  alliance?: string;
  memberNumber: string;
  tier?: string;
}

export interface LoyaltyCardsListResponse {
  cards: LoyaltyCard[];
}

