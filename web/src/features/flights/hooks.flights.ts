import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { flightApi } from "./api.flights";
import { CreateFlightSearchPayload, PollFlightSearchParams } from "./types.flights";

export const FLIGHT_KEYS = {
  all: ["flights"] as const,
  session: (token: string) => [...FLIGHT_KEYS.all, "session", token] as const,
  poll: (params: PollFlightSearchParams) => [...FLIGHT_KEYS.all, "poll", params] as const,
  itinerary: (id: string) => [...FLIGHT_KEYS.all, "itinerary", id] as const,
  autocomplete: (query: string) => [...FLIGHT_KEYS.all, "autocomplete", query] as const,
  calendar: (origin: string, dest: string, ym: string) =>
    [...FLIGHT_KEYS.all, "calendar", origin, dest, ym] as const,
  popularDeals: (origin?: string) =>
    [...FLIGHT_KEYS.all, "deals", "popular", origin || "ALL"] as const,
  dealsFromOrigin: (origin: string) =>
    [...FLIGHT_KEYS.all, "deals", "from", origin] as const,
  routeOverview: (fromPlace: string, toPlace: string) =>
    [...FLIGHT_KEYS.all, "routes", fromPlace, toPlace, "overview"] as const,
};


/**
 * Mutation hook to initialize a flight search session.
 */
export function useCreateFlightSearchMutation() {
  return useMutation({
    mutationFn: (payload: CreateFlightSearchPayload) =>
      flightApi.createSearchV1(payload),
  });
}

/**
 * Query hook for polling flight search results.
 * Automatically polls at 2-second intervals while status is 'IN_PROGRESS'.
 */
export function usePollFlightSearchQuery(params: PollFlightSearchParams) {
  return useQuery({
    queryKey: FLIGHT_KEYS.poll(params),
    queryFn: () => flightApi.pollSearchV1(params),
    enabled: Boolean(params.sessionToken),
    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data) return 1500;
      return data.status === "IN_PROGRESS" ? 2000 : false;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

/**
 * Query hook to fetch detailed information for a single itinerary.
 */
export function useItineraryDetailsQuery(itineraryId: string) {
  return useQuery({
    queryKey: FLIGHT_KEYS.itinerary(itineraryId),
    queryFn: () => flightApi.getItineraryDetailsV1(itineraryId),
    enabled: Boolean(itineraryId),
    staleTime: 1000 * 60 * 15,
  });
}

/**
 * Query hook for airport and place autocomplete with debounce support.
 */
export function useAirportAutocompleteQuery(query: string) {
  return useQuery({
    queryKey: FLIGHT_KEYS.autocomplete(query),
    queryFn: () => flightApi.autocompleteAirportsV1(query),
    enabled: query.trim().length >= 2,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}

/**
 * Query hook to fetch indicative lowest prices for a calendar view.
 */
export function useIndicativeCalendarQuery(
  originPlaceId: string,
  destinationPlaceId: string,
  yearMonth: string
) {
  return useQuery({
    queryKey: FLIGHT_KEYS.calendar(originPlaceId, destinationPlaceId, yearMonth),
    queryFn: () =>
      flightApi.getIndicativeCalendarV1(originPlaceId, destinationPlaceId, yearMonth),
    enabled: Boolean(originPlaceId && destinationPlaceId && yearMonth),
    staleTime: 1000 * 60 * 60 * 6, // 6 hours
  });
}

/**
 * Query hook to fetch popular flight deals with optional origin filter.
 */
export function usePopularDealsQuery(origin?: string) {
  return useQuery({
    queryKey: FLIGHT_KEYS.popularDeals(origin),
    queryFn: () => flightApi.getPopularDealsV1(origin),
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}

/**
 * Query hook to fetch flight deals departing from a specific origin.
 */
export function useDealsFromOriginQuery(origin: string) {
  return useQuery({
    queryKey: FLIGHT_KEYS.dealsFromOrigin(origin),
    queryFn: () => flightApi.getDealsFromOriginV1(origin),
    enabled: Boolean(origin),
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}

/**
 * Query hook to fetch route overview for programmatic SEO and route guides.
 */
export function useRouteOverviewQuery(fromPlace: string, toPlace: string) {
  return useQuery({
    queryKey: FLIGHT_KEYS.routeOverview(fromPlace, toPlace),
    queryFn: () => flightApi.getRouteOverviewV1(fromPlace, toPlace),
    enabled: Boolean(fromPlace && toPlace),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}

