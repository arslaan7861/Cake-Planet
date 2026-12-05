export function formatCurrency(amount: number, currency: 'INR' | 'AED' | 'GBP' = 'INR'): string {
  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  if (currency === 'AED') {
    return `AED ${amount.toLocaleString('en-US')}`;
  }
  return `£${amount.toLocaleString('en-GB')}`;
}

export function formatINR(amount: number): string {
  return formatCurrency(amount, 'INR');
}
