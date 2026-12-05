export type UserRole = 'CUSTOMER' | 'SUPER_ADMIN' | 'KITCHEN_STAFF' | 'DELIVERY_RIDER';

export interface User {
  id: string;
  phoneNumber?: string;
  email?: string;
  fullName: string;
  role: UserRole;
  city: string;
  createdAt: string;
}

export interface CustomerProfile extends User {
  role: 'CUSTOMER';
  savedAddresses: CustomerAddress[];
  loyaltyPoints: number;
}

export interface CustomerAddress {
  id: string;
  label: 'HOME' | 'WORK' | 'CELEBRATION_VENUE';
  recipientName: string;
  phoneNumber: string;
  addressLine: string;
  city: string;
  pincode: string;
  isSurpriseRecipient?: boolean;
}
