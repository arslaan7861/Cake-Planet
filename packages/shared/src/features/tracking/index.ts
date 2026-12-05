import { AxiosInstance } from 'axios';
import { Order } from '../../types/order';

export const createTrackingApi = (api: AxiosInstance) => ({
  getOrderTracking: (orderId: string) =>
    api.get<Order>(`/api/v1/orders/${orderId}/track`).then(r => r.data),
});

export * from '../../types/order';
