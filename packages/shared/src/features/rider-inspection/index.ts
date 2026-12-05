import { AxiosInstance } from 'axios';
import { FragileInspectionChecklistInput } from '../../schemas/fleet.schema';
import { FragileInspectionAudit } from '../../types/fleet';

export const createRiderInspectionApi = (api: AxiosInstance) => ({
  submitFragileAudit: (data: FragileInspectionChecklistInput) =>
    api.post<FragileInspectionAudit>('/api/v1/fleet/inspection/verify', data).then(r => r.data),
});

export * from '../../schemas/fleet.schema';
export * from '../../types/fleet';
