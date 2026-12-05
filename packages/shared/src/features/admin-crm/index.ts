import { AxiosInstance } from 'axios';
import { OccasionReminder } from '../../types/admin';

export const createAdminCrmApi = (api: AxiosInstance) => ({
  getUpcomingOccasions: (daysAhead: number = 7) =>
    api.get<OccasionReminder[]>('/api/v1/admin/crm/occasions', { params: { daysAhead } }).then(r => r.data),

  triggerOccasionWhatsApp: (occasionId: string) =>
    api.post<{ status: string }>(`/api/v1/admin/crm/occasions/${occasionId}/send-reminder`).then(r => r.data),
});

export * from '../../types/admin';
