import { AxiosInstance } from 'axios';
import { Order } from '../../types/order';

export const createAdminDispatchApi = (api: AxiosInstance) => ({
  getPendingDispatches: (hubId?: string) =>
    api.get<Order[]>('/api/v1/admin/dispatch/queue', { params: { hubId } }).then(r => r.data),

  assignPartnerBakery: (orderId: string, partnerBakeryId: string) =>
    api.post<Order>(`/api/v1/admin/dispatch/${orderId}/assign`, { partnerBakeryId }).then(r => r.data),
});

export * from '../../types/order';
export * from '../../types/admin';
