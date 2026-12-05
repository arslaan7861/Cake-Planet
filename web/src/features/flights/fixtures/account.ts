/**
 * Mock data fixtures for user account, trips, price alerts, saved flights, and travelers.
 */

export interface MockTrip {
  id: string;
  bookingReference: string;
  partnerName: string;
  status: "CONFIRMED" | "COMPLETED" | "CANCELLED";
  origin: { iata: string; cityName: string };
  destination: { iata: string; cityName: string };
  departureDate: string;
  returnDate?: string;
  passengers: string[];
  totalPrice: number;
  carrierName: string;
  flightNumber: string;
}

export interface MockPriceAlert {
  id: string;
  origin: { iata: string; cityName: string };
  destination: { iata: string; cityName: string };
  targetPrice: number;
  currentLowestPrice: number;
  frequency: "INSTANT" | "DAILY";
  isActive: boolean;
  createdAt: string;
}

export interface MockSavedFlight {
  id: string;
  origin: { iata: string; cityName: string };
  destination: { iata: string; cityName: string };
  departureDate: string;
  carrierName: string;
  priceWhenSaved: number;
  currentPrice: number;
  isDirect: boolean;
  duration: string;
}

export interface MockTraveler {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  passportNumber: string;
  passportCountry: string;
  expiryDate: string;
  isPrimary: boolean;
}

export interface MockLoyaltyCard {
  id: string;
  programName: string;
  alliance: "Star Alliance" | "Oneworld" | "SkyTeam" | "Independent";
  memberNumber: string;
  tier: string;
}

export const MOCK_TRIPS: MockTrip[] = [
  {
    id: "trip_1",
    bookingReference: "ST-94821",
    partnerName: "Shifa Travels Direct",
    status: "CONFIRMED",
    origin: { iata: "DEL", cityName: "New Delhi" },
    destination: { iata: "BOM", cityName: "Mumbai" },
    departureDate: "2026-11-20T08:30:00Z",
    returnDate: "2026-11-27T18:45:00Z",
    passengers: ["Aarav Sharma"],
    totalPrice: 7698.0,
    carrierName: "IndiGo",
    flightNumber: "6E 204",
  },
  {
    id: "trip_2",
    bookingReference: "EK-77120",
    partnerName: "Emirates Partner Portal",
    status: "COMPLETED",
    origin: { iata: "BOM", cityName: "Mumbai" },
    destination: { iata: "DXB", cityName: "Dubai" },
    departureDate: "2026-08-14T11:15:00Z",
    returnDate: "2026-08-22T21:00:00Z",
    passengers: ["Aarav Sharma"],
    totalPrice: 34500.0,
    carrierName: "Emirates",
    flightNumber: "EK 501",
  },
];

export const MOCK_PRICE_ALERTS: MockPriceAlert[] = [
  {
    id: "alert_1",
    origin: { iata: "DEL", cityName: "New Delhi" },
    destination: { iata: "DXB", cityName: "Dubai" },
    targetPrice: 15000,
    currentLowestPrice: 16499,
    frequency: "INSTANT",
    isActive: true,
    createdAt: "2026-10-01",
  },
  {
    id: "alert_2",
    origin: { iata: "BOM", cityName: "Mumbai" },
    destination: { iata: "GOI", cityName: "Goa" },
    targetPrice: 2800,
    currentLowestPrice: 3199,
    frequency: "DAILY",
    isActive: true,
    createdAt: "2026-09-20",
  },
];

export const MOCK_SAVED_FLIGHTS: MockSavedFlight[] = [
  {
    id: "saved_1",
    origin: { iata: "DEL", cityName: "New Delhi" },
    destination: { iata: "DXB", cityName: "Dubai" },
    departureDate: "2026-11-15",
    carrierName: "Emirates",
    priceWhenSaved: 17500,
    currentPrice: 16200, // Price drop
    isDirect: true,
    duration: "3h 50m",
  },
  {
    id: "saved_2",
    origin: { iata: "BOM", cityName: "Mumbai" },
    destination: { iata: "GOI", cityName: "Goa" },
    departureDate: "2026-12-05",
    carrierName: "IndiGo",
    priceWhenSaved: 3500,
    currentPrice: 2999, // Price drop
    isDirect: true,
    duration: "1h 15m",
  },
];

export const MOCK_TRAVELERS: MockTraveler[] = [
  {
    id: "trav_1",
    firstName: "Aarav",
    lastName: "Sharma",
    dateOfBirth: "1994-06-15",
    passportNumber: "Z1234567",
    passportCountry: "India",
    expiryDate: "2032-05-10",
    isPrimary: true,
  },
  {
    id: "trav_2",
    firstName: "Priya",
    lastName: "Sharma",
    dateOfBirth: "1996-09-22",
    passportNumber: "T9876543",
    passportCountry: "India",
    expiryDate: "2030-11-14",
    isPrimary: false,
  },
];

export const MOCK_LOYALTY_CARDS: MockLoyaltyCard[] = [
  {
    id: "loyalty_1",
    programName: "Air India Flying Returns",
    alliance: "Star Alliance",
    memberNumber: "AI-9948201",
    tier: "Gold",
  },
  {
    id: "loyalty_2",
    programName: "IndiGo 6E Rewards",
    alliance: "Independent",
    memberNumber: "6E-1029384",
    tier: "BluChip Platinum",
  },
  {
    id: "loyalty_3",
    programName: "Emirates Skywards",
    alliance: "Independent",
    memberNumber: "EK-8472910",
    tier: "Silver",
  },
];
