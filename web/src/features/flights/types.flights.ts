/**
 * Feature-scoped type exports and response contracts for Flights.
 */

import {
  Agent,
  CabinClass,
  Carrier,
  FilterFacets,
  FlightSearchPollResponse,
  Itinerary,
  Leg,
  Place,
  PricingOption,
  SearchQueryParams,
  SearchStatus,
  Segment,
  SortCriterion,
} from "@/types/flight";

export type {
  Agent,
  CabinClass,
  Carrier,
  FilterFacets,
  FlightSearchPollResponse,
  Itinerary,
  Leg,
  Place,
  PricingOption,
  SearchQueryParams,
  SearchStatus,
  Segment,
  SortCriterion,
};

export interface CreateFlightSearchPayload {
  originPlaceId: string;
  destinationPlaceId: string;
  departureDate: string;
  returnDate?: string;
  cabinClass?: CabinClass;
  adults?: number;
  children?: number;
  infants?: number;
  directOnly?: boolean;
}

export interface CreateFlightSearchResponse {
  sessionToken: string;
  status: SearchStatus;
}

export interface PollFlightSearchParams {
  sessionToken: string;
  sort?: SortCriterion;
  page?: number;
  pageSize?: number;
  stops?: "direct" | "1_stop" | "2_plus";
  maxPrice?: number;
  carriers?: string;
}

export interface AirportAutocompleteResponse {
  places: Place[];
}

export interface DailyPrice {
  date: string;
  price: number;
  isDirect: boolean;
}

export interface IndicativePriceResponse {
  originPlaceId: string;
  destinationPlaceId: string;
  yearMonth: string;
  prices: DailyPrice[];
}

export interface ItineraryDetailsResponse {
  itinerary: Itinerary;
  legs: Leg[];
  segments: Segment[];
  places: Record<string, Place>;
  carriers: Record<string, Carrier>;
  agents: Record<string, Agent>;
}

export interface PopularDealOrigin {
  iata: string;
  cityName: string;
  countryName: string;
}

export interface PopularDealDestination {
  iata: string;
  cityName: string;
  countryName: string;
  imageUrl: string;
}

export interface PopularDealCarrier {
  name: string;
  iata: string;
  logoUrl?: string;
}

export interface PopularDeal {
  id: string;
  origin: PopularDealOrigin;
  destination: PopularDealDestination;
  price: number;
  currency?: string;
  departureDate: string;
  returnDate: string;
  carrier: PopularDealCarrier;
  isDirect: boolean;
  tag?: string;
}

export interface PopularDealsResponse {
  deals: PopularDeal[];
}

export interface RoutePlaceInfo {
  iata: string;
  cityName: string;
  airportName: string;
  countryName: string;
}

export interface DirectAirlineInfo {
  name: string;
  iata: string;
  weeklyFlights: number;
}

export interface MonthlyPriceInfo {
  month: string;
  price: number;
  isCheapest?: boolean;
}

export interface RouteFaqInfo {
  question: string;
  answer: string;
}

export interface RouteOverviewResponse {
  fromPlace: RoutePlaceInfo;
  toPlace: RoutePlaceInfo;
  distanceKm: number;
  averageFlightTime: string;
  cheapestMonth: string;
  directAirlines: DirectAirlineInfo[];
  monthlyPrices: MonthlyPriceInfo[];
  faqs: RouteFaqInfo[];
}

