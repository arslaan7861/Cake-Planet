export type BookingStatus =
  | "DRAFT"
  | "PAYMENT_PENDING"
  | "CONFIRMED"
  | "CANCELLED";
export type PassengerType = "ADULT" | "CHILD" | "INFANT";
export type Gender = "MALE" | "FEMALE" | "UNSPECIFIED";

export interface AddOns {
  checkedBags: number;
  carryOnBags: number;
  seatPreference?: string | null;
  carbonOffset?: boolean;
}

export interface EmergencyContact {
  name?: string | null;
  relationship?: string | null;
  phone?: string | null;
}

export interface PassengerInfo {
  id?: string;
  title?: string | null;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  dob: string;
  gender: Gender;
  type: PassengerType;
  passportNumber?: string | null;
  passportCountry?: string | null;
  passportExpiry?: string | null;
  knownTravelerNumber?: string | null;
  emergencyContact?: EmergencyContact | null;
  addOns?: AddOns;
}

export interface PriceBreakdown {
  base: number;
  taxesAndFees: number;
  total: number;
  currency: string;
}

export interface BookingDraftRequest {
  flightId: string;
  providerId: string;
  price: PriceBreakdown;
}

export interface PassengersUpdateRequest {
  contactEmail: string;
  contactPhone?: string | null;
  passengers: PassengerInfo[];
  smsAlertsOptIn?: boolean;
}

export interface PaymentRequest {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
  billingAddressSame?: boolean;
  billingAddress?: {
    street?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  };
}

export interface BookingResponse {
  id: string;
  flightId: string;
  providerId: string;
  userId?: string | null;
  status: BookingStatus;
  price: PriceBreakdown;
  contactEmail?: string | null;
  contactPhone?: string | null;
  passengers: PassengerInfo[];
  createdAt: string;
  expiresAt: string;
  pnr?: string | null;
}
