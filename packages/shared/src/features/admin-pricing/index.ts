import { AxiosInstance } from 'axios';
import { CityPricingRuleInput } from '../../schemas/admin.schema';

export const createAdminPricingApi = (api: AxiosInstance) => ({
  getCityPricingRules: () =>
    api.get<CityPricingRuleInput[]>('/api/v1/admin/pricing').then(r => r.data),

  updateCityPricingRule: (city: string, data: Partial<CityPricingRuleInput>) =>
    api.put<CityPricingRuleInput>(`/api/v1/admin/pricing/${city}`, data).then(r => r.data),
});

export * from '../../schemas/admin.schema';
