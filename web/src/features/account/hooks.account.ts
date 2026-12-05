import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { accountApi } from "./api.account";
import {
  CreateLoyaltyCardPayload,
  CreatePriceAlertRequest,
  CreateSavedFlightRequest,
  CreateTravelerRequest,
  LoyaltyCard,
  LoyaltyCardsListResponse,
  PriceAlertResponse,
  SavedFlightResponse,
  SavedTravelerResponse,
  UpdatePriceAlertRequest,
  UpdateTravelerRequest,
  UserProfileResponse,
  UserProfileUpdateRequest,
} from "./types.account";


export const ACCOUNT_KEYS = {
  all: ["account"] as const,
  profile: () => [...ACCOUNT_KEYS.all, "profile"] as const,
  savedFlights: () => [...ACCOUNT_KEYS.all, "saved-flights"] as const,
  priceAlerts: () => [...ACCOUNT_KEYS.all, "price-alerts"] as const,
  travelers: () => [...ACCOUNT_KEYS.all, "travelers"] as const,
  loyaltyCards: () => [...ACCOUNT_KEYS.all, "loyalty-cards"] as const,
};


// ==========================================
// User Profile Hooks
// ==========================================

export function useUserProfileQuery() {
  return useQuery<UserProfileResponse, Error>({
    queryKey: ACCOUNT_KEYS.profile(),
    queryFn: () => accountApi.getProfile(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
}

export function useUpdateUserProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation<UserProfileResponse, Error, UserProfileUpdateRequest>({
    mutationFn: (data) => accountApi.updateProfile(data),
    onSuccess: (data) => {
      queryClient.setQueryData(ACCOUNT_KEYS.profile(), data);
      queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
    },
  });
}

// ==========================================
// Saved Flights Hooks (Watchlist)
// ==========================================

export function useSavedFlightsQuery() {
  return useQuery<SavedFlightResponse[], Error>({
    queryKey: ACCOUNT_KEYS.savedFlights(),
    queryFn: () => accountApi.getSavedFlights(),
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  });
}

export function useCreateSavedFlightMutation() {
  const queryClient = useQueryClient();

  return useMutation<SavedFlightResponse, Error, CreateSavedFlightRequest>({
    mutationFn: (data) => accountApi.createSavedFlight(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.savedFlights() });
    },
  });
}

export function useDeleteSavedFlightMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (flightId) => accountApi.deleteSavedFlight(flightId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.savedFlights() });
    },
  });
}

// ==========================================
// Price Alerts Hooks
// ==========================================

export function usePriceAlertsQuery() {
  return useQuery<PriceAlertResponse[], Error>({
    queryKey: ACCOUNT_KEYS.priceAlerts(),
    queryFn: () => accountApi.getPriceAlerts(),
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  });
}

export function useCreatePriceAlertMutation() {
  const queryClient = useQueryClient();

  return useMutation<PriceAlertResponse, Error, CreatePriceAlertRequest>({
    mutationFn: (data) => accountApi.createPriceAlert(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.priceAlerts() });
    },
  });
}

export function useTogglePriceAlertMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    PriceAlertResponse,
    Error,
    { alertId: string; data: UpdatePriceAlertRequest }
  >({
    mutationFn: ({ alertId, data }) =>
      accountApi.updatePriceAlert(alertId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.priceAlerts() });
    },
  });
}

export function useDeletePriceAlertMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (alertId) => accountApi.deletePriceAlert(alertId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.priceAlerts() });
    },
  });
}

// ==========================================
// Companion Travelers Hooks
// ==========================================

export function useTravelersQuery() {
  return useQuery<SavedTravelerResponse[], Error>({
    queryKey: ACCOUNT_KEYS.travelers(),
    queryFn: () => accountApi.getTravelers(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
}

export function useCreateTravelerMutation() {
  const queryClient = useQueryClient();

  return useMutation<SavedTravelerResponse, Error, CreateTravelerRequest>({
    mutationFn: (data) => accountApi.createTraveler(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.travelers() });
    },
  });
}

export function useUpdateTravelerMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    SavedTravelerResponse,
    Error,
    { travelerId: string; data: UpdateTravelerRequest }
  >({
    mutationFn: ({ travelerId, data }) =>
      accountApi.updateTraveler(travelerId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.travelers() });
    },
  });
}

export function useDeleteTravelerMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (travelerId) => accountApi.deleteTraveler(travelerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.travelers() });
    },
  });
}

// ==========================================
// Loyalty Cards Hooks
// ==========================================

export function useLoyaltyCardsQuery() {
  return useQuery<LoyaltyCardsListResponse, Error>({
    queryKey: ACCOUNT_KEYS.loyaltyCards(),
    queryFn: () => accountApi.getLoyaltyCards(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
}

export function useCreateLoyaltyCardMutation() {
  const queryClient = useQueryClient();

  return useMutation<LoyaltyCard, Error, CreateLoyaltyCardPayload>({
    mutationFn: (data) => accountApi.createLoyaltyCard(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.loyaltyCards() });
    },
  });
}

export function useDeleteLoyaltyCardMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (cardId) => accountApi.deleteLoyaltyCard(cardId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNT_KEYS.loyaltyCards() });
    },
  });
}

