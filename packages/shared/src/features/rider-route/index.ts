import { AxiosInstance } from 'axios';
import { RiderLocationPing } from '../../types/fleet';

export const createRiderRouteApi = (api: AxiosInstance) => ({
  sendLocationPing: (ping: RiderLocationPing) =>
    api.post<{ acknowledged: boolean }>('/api/v1/fleet/location/ping', ping).then(r => r.data),

  completeHandover: (orderId: string, proofPhotoUrl?: string, recipientOtp?: string) =>
    api.post<{ status: string }>(`/api/v1/fleet/orders/${orderId}/complete`, { proofPhotoUrl, recipientOtp }).then(r => r.data),
});

export * from '../../types/fleet';
