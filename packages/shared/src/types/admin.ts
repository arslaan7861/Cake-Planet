export interface AdminKpiOverview {
  todayTotalOrders: number;
  activeKitchenDispatches: number;
  fleetTransitCount: number;
  partnerSlaCompliance: number;
  revenueTodayINR: number;
}

export interface PartnerBakery {
  id: string;
  name: string;
  city: string;
  address: string;
  rating: number;
  activeOrdersCount: number;
  isColdChainAudited: boolean;
  status: 'ACTIVE' | 'AT_CAPACITY' | 'INACTIVE';
}

export interface OccasionReminder {
  id: string;
  customerId: string;
  customerName: string;
  occasionType: 'BIRTHDAY' | 'ANNIVERSARY' | 'CORPORATE';
  celebrationDate: string;
  honoreeName: string;
  suggestedCakeId: string;
  whatsappCampaignStatus: 'PENDING' | 'SENT' | 'CONVERTED';
}
