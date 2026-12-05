import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { checkoutApi } from "./api.checkout";
import {
  BookingDraftRequest,
  BookingResponse,
  PassengersUpdateRequest,
  PaymentRequest,
} from "./types.checkout";

export const CHECKOUT_KEYS = {
  all: ["checkout"] as const,
  myBookings: () => [...CHECKOUT_KEYS.all, "my-bookings"] as const,
  bookingDetails: (id: string) => [...CHECKOUT_KEYS.all, "booking", id] as const,
};

/**
 * Hook to retrieve all bookings belonging to the authenticated user.
 */
export function useMyBookingsQuery() {
  return useQuery<BookingResponse[], Error>({
    queryKey: CHECKOUT_KEYS.myBookings(),
    queryFn: () => checkoutApi.getMyBookings(),
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  });
}

/**
 * Hook to retrieve a single booking by UUID.
 */
export function useBookingDetailsQuery(bookingId: string) {
  return useQuery<BookingResponse, Error>({
    queryKey: CHECKOUT_KEYS.bookingDetails(bookingId),
    queryFn: () => checkoutApi.getBooking(bookingId),
    enabled: Boolean(bookingId),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
}

/**
 * Hook to initialize a new draft booking.
 */
export function useCreateBookingDraftMutation() {
  const queryClient = useQueryClient();

  return useMutation<BookingResponse, Error, BookingDraftRequest>({
    mutationFn: (payload) => checkoutApi.createDraft(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(CHECKOUT_KEYS.bookingDetails(data.id), data);
    },
  });
}

/**
 * Hook to update contact details and passenger manifest for a booking.
 */
export function useUpdatePassengersMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    BookingResponse,
    Error,
    { bookingId: string; data: PassengersUpdateRequest }
  >({
    mutationFn: ({ bookingId, data }) =>
      checkoutApi.updatePassengers(bookingId, data),
    onSuccess: (data) => {
      queryClient.setQueryData(CHECKOUT_KEYS.bookingDetails(data.id), data);
    },
  });
}

/**
 * Hook to process sandboxed payment and finalize booking.
 */
export function useProcessPaymentMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    BookingResponse,
    Error,
    { bookingId: string; data: PaymentRequest }
  >({
    mutationFn: ({ bookingId, data }) =>
      checkoutApi.processPayment(bookingId, data),
    onSuccess: (data) => {
      queryClient.setQueryData(CHECKOUT_KEYS.bookingDetails(data.id), data);
      queryClient.invalidateQueries({ queryKey: CHECKOUT_KEYS.myBookings() });
    },
  });
}
