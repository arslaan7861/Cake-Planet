import { api } from "@/lib/api";
import {
  AirportAutocompleteResponse,
  CreateFlightSearchPayload,
  CreateFlightSearchResponse,
  FlightSearchPollResponse,
  IndicativePriceResponse,
  ItineraryDetailsResponse,
  PollFlightSearchParams,
  PopularDealsResponse,
  RouteOverviewResponse,
} from "./types.flights";


/**
 * Pure Axios API network calls for the Flights domain.
 * Strictly targeting /v1/flights API endpoints.
 */
export const flightApi = {
  createSearchV1: async (
    payload: CreateFlightSearchPayload
  ): Promise<CreateFlightSearchResponse> => {
    return await api.post("/v1/flights/search/create", payload);
  },

  pollSearchV1: async ({
    sessionToken,
    sort = "best",
    page = 1,
    pageSize = 10,
    stops,
    maxPrice,
    carriers,
  }: PollFlightSearchParams): Promise<FlightSearchPollResponse> => {
    return await api.get(`/v1/flights/search/poll/${sessionToken}`, {
      params: {
        sort,
        page,
        pageSize,
        stops,
        maxPrice,
        carriers,
      },
    });
  },

  getItineraryDetailsV1: async (
    itineraryId: string
  ): Promise<ItineraryDetailsResponse> => {
    return await api.get(`/v1/flights/itineraries/${itineraryId}`);
  },

  autocompleteAirportsV1: async (
    query: string
  ): Promise<AirportAutocompleteResponse> => {
    return await api.get("/v1/flights/airports/autocomplete", {
      params: { query },
    });
  },

  getIndicativeCalendarV1: async (
    originPlaceId: string,
    destinationPlaceId: string,
    yearMonth: string
  ): Promise<IndicativePriceResponse> => {
    return await api.get("/v1/flights/indicative/calendar", {
      params: {
        originPlaceId,
        destinationPlaceId,
        yearMonth,
      },
    });
  },

  getPopularDealsV1: async (
    origin?: string
  ): Promise<PopularDealsResponse> => {
    return await api.get("/v1/flights/deals/popular", {
      params: origin ? { origin } : undefined,
    });
  },

  getDealsFromOriginV1: async (
    origin: string
  ): Promise<PopularDealsResponse> => {
    return await api.get(`/v1/flights/deals/from/${origin}`);
  },

  getRouteOverviewV1: async (
    fromPlace: string,
    toPlace: string
  ): Promise<RouteOverviewResponse> => {
    return await api.get(`/v1/flights/routes/${fromPlace}/${toPlace}/overview`);
  },
};

