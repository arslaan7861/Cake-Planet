export interface CartItem {
  productId: string;
  name: string;
  weightKg: number;
  isEggless: boolean;
  price: number;
  quantity: number;
  fondantInscription?: string;
  imageUrl?: string;
}

export function calculateCartTotals(items: CartItem[]): { subtotal: number; total: number } {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  return { subtotal, total: subtotal };
}
