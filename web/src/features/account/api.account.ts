import { api } from "@/lib/api";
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

export const accountApi = {
  // Profile
  getProfile: async (): Promise<UserProfileResponse> => {
    return await api.get("/v1/account/profile");
  },

  updateProfile: async (
    data: UserProfileUpdateRequest
  ): Promise<UserProfileResponse> => {
    return await api.patch("/v1/account/profile", data);
  },

  // Saved Flights Watchlist
  getSavedFlights: async (): Promise<SavedFlightResponse[]> => {
    return await api.get("/v1/account/saved-flights");
  },

  createSavedFlight: async (
    data: CreateSavedFlightRequest
  ): Promise<SavedFlightResponse> => {
    return await api.post("/v1/account/saved-flights", data);
  },

  deleteSavedFlight: async (flightId: string): Promise<void> => {
    return await api.delete(`/v1/account/saved-flights/${flightId}`);
  },

  // Price Alerts
  getPriceAlerts: async (): Promise<PriceAlertResponse[]> => {
    return await api.get("/v1/account/price-alerts");
  },

  createPriceAlert: async (
    data: CreatePriceAlertRequest
  ): Promise<PriceAlertResponse> => {
    return await api.post("/v1/account/price-alerts", data);
  },

  updatePriceAlert: async (
    alertId: string,
    data: UpdatePriceAlertRequest
  ): Promise<PriceAlertResponse> => {
    return await api.patch(`/v1/account/price-alerts/${alertId}`, data);
  },

  deletePriceAlert: async (alertId: string): Promise<void> => {
    return await api.delete(`/v1/account/price-alerts/${alertId}`);
  },

  // Companion Travelers
  getTravelers: async (): Promise<SavedTravelerResponse[]> => {
    return await api.get("/v1/account/travelers");
  },

  createTraveler: async (
    data: CreateTravelerRequest
  ): Promise<SavedTravelerResponse> => {
    return await api.post("/v1/account/travelers", data);
  },

  updateTraveler: async (
    travelerId: string,
    data: UpdateTravelerRequest
  ): Promise<SavedTravelerResponse> => {
    return await api.put(`/v1/account/travelers/${travelerId}`, data);
  },

  deleteTraveler: async (travelerId: string): Promise<void> => {
    return await api.delete(`/v1/account/travelers/${travelerId}`);
  },

  // Loyalty Cards & Alliance Programs
  getLoyaltyCards: async (): Promise<LoyaltyCardsListResponse> => {
    return await api.get("/v1/account/loyalty-cards");
  },

  createLoyaltyCard: async (
    data: CreateLoyaltyCardPayload
  ): Promise<LoyaltyCard> => {
    return await api.post("/v1/account/loyalty-cards", data);
  },

  deleteLoyaltyCard: async (cardId: string): Promise<void> => {
    return await api.delete(`/v1/account/loyalty-cards/${cardId}`);
  },
};

