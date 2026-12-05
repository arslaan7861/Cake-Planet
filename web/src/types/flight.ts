export type CabinClass = 'economy' | 'premium_economy' | 'business' | 'first';

export type SearchStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETE' | 'EXPIRED' | 'FAILED';

export interface Place {
  id: string;
  iata: string;
  name: string;
  cityName?: string;
  city_name?: string;
  countryName?: string;
  country_name?: string;
  countryCode?: string;
  country_code?: string;
  type: 'airport' | 'city' | 'station';
}

export interface Carrier {
  id: string;
  iata: string;
  name: string;
  logoUrl: string;
  displayCode: string;
  isAlliance?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  type: 'AIRLINE' | 'OTA';
  logoUrl: string;
  rating: number;
  feedbackCount: number;
  isDirect: boolean;
}

export interface Segment {
  id: string;
  originPlaceId: string;
  destinationPlaceId: string;
  departureTime: string; // ISO 8601
  arrivalTime: string;   // ISO 8601
  durationMinutes: number;
  marketingCarrierId: string;
  operatingCarrierId: string;
  marketingFlightNumber: string;
  operatingFlightNumber?: string;
  aircraftType?: string;
  cabinClass: CabinClass;
}

export interface Leg {
  id: string;
  originPlaceId: string;
  destinationPlaceId: string;
  departureTime: string; // ISO 8601
  arrivalTime: string;   // ISO 8601
  durationMinutes: number;
  stopCount: number;
  segmentIds: string[];
  carrierIds: string[];
  layoverDurations?: number[]; // Minutes
}

export interface PricingOption {
  agentId: string;
  price: number;
  currency: string;
  deepLink: string;
  fares?: Array<{
    passengerType: 'ADULT' | 'CHILD' | 'INFANT';
    amount: number;
  }>;
  isFrequentFlyerEligible?: boolean;
  baggageAllowance?: {
    cabinBagIncluded: boolean;
    checkedBagIncluded: boolean;
    maxWeightKg?: number;
  };
}

export interface Itinerary {
  id: string;
  legIds: string[]; // [outboundLegId, inboundLegId]
  pricingOptions: PricingOption[];
  cheapestPrice: number;
  fastestDuration: number;
  bestScore: number;
  isEcoFriendly?: boolean;
  co2EmissionsKg?: number;
  co2SavingsPct?: number; // e.g. -15%
}

export interface FilterFacetOption {
  count: number;
  minPrice?: number;
  min_price?: number;
}

export interface FilterFacets {
  minPrice?: number;
  min_price?: number;
  maxPrice?: number;
  max_price?: number;
  stops?: {
    direct?: FilterFacetOption;
    oneStop?: FilterFacetOption;
    "1_stop"?: FilterFacetOption;
    twoPlusStops?: FilterFacetOption;
    "2_plus"?: FilterFacetOption;
  };
  carriers?: Record<string, FilterFacetOption>;
  airports?: Record<string, FilterFacetOption>;
}

export interface FlightSearchPollResponse {
  sessionToken: string;
  status: SearchStatus;
  totalResults: number;
  itineraries: Itinerary[];
  legs: Record<string, Leg>;
  segments: Record<string, Segment>;
  places: Record<string, Place>;
  carriers: Record<string, Carrier>;
  agents: Record<string, Agent>;
  facets?: FilterFacets;
}

export type SortCriterion = 'best' | 'cheapest' | 'fastest';

export interface SearchQueryParams {
  originPlaceId: string;
  destinationPlaceId: string;
  departureDate: string; // YYYY-MM-DD
  returnDate?: string;    // YYYY-MM-DD
  cabinClass: CabinClass;
  adults: number;
  children?: number;
  infants?: number;
  directOnly?: boolean;
}
