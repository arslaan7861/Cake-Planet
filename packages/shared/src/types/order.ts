export type OrderStatus = 
  | 'PAYMENT_PENDING'
  | 'CONFIRMED'
  | 'BAKING'
  | 'KITCHEN_AUDIT'
  | 'READY_FOR_PICKUP'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'CANCELLED';

export interface OrderItem {
  productId: string;
  productName: string;
  weightKg: number;
  isEggless: boolean;
  quantity: number;
  price: number;
  customInscription?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  recipientName: string;
  recipientPhone: string;
  deliveryAddress: string;
  city: string;
  pincode: string;
  isSurpriseDelivery: boolean;
  deliveryDate: string;
  deliverySlot: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  assignedKitchenHub: string;
  assignedRiderId?: string;
  assignedRiderName?: string;
  createdAt: string;
}
