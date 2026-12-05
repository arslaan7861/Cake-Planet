import { api } from "@/lib/api";
import { 
  BookingDraftRequest, 
  BookingResponse, 
  PassengersUpdateRequest, 
  PaymentRequest 
} from "./types.checkout";

export const checkoutApi = {
  createDraft: async (data: BookingDraftRequest): Promise<BookingResponse> => {
    return await api.post("/v1/bookings", data);
  },

  getBooking: async (bookingId: string): Promise<BookingResponse> => {
    return await api.get(`/v1/bookings/${bookingId}`);
  },

  updatePassengers: async (bookingId: string, data: PassengersUpdateRequest): Promise<BookingResponse> => {
    return await api.put(`/v1/bookings/${bookingId}/passengers`, data);
  },

  processPayment: async (bookingId: string, data: PaymentRequest): Promise<BookingResponse> => {
    return await api.post(`/v1/bookings/${bookingId}/pay`, data);
  },
  
  getMyBookings: async (): Promise<BookingResponse[]> => {
    return await api.get("/v1/bookings/my-bookings");
  }
};
