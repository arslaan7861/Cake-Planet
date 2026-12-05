export function formatDeliverySlot(slot: string): string {
  if (slot === 'midnight') return '11:30 PM – 12:15 AM (Midnight)';
  if (slot === 'express') return '45-Minute Express Delivery';
  return slot;
}

export function isPastCutoff(timeIso: string, cutoffHour24: number = 20): boolean {
  const date = new Date(timeIso);
  return date.getHours() >= cutoffHour24;
}
