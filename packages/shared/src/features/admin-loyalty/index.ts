import { AxiosInstance } from 'axios';

export interface LoyaltyTierInfo {
  tierName: string;
  minPoints: number;
  discountPercentage: number;
}

export const createAdminLoyaltyApi = (api: AxiosInstance) => ({
  getLoyaltyTiers: () =>
    api.get<LoyaltyTierInfo[]>('/api/v1/admin/loyalty/tiers').then(r => r.data),
});
