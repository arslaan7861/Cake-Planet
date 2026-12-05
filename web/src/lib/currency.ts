export const CURRENCY_SYMBOL = "₹";
export const DEFAULT_CURRENCY = "INR";

/**
 * Formats a numeric price into a localized currency string.
 * Defaults to Indian Rupee (INR / ₹) with standard integer or 2-decimal formatting.
 */
export function formatPrice(
  amount: number | string | undefined | null,
  currency: string = DEFAULT_CURRENCY,
  showDecimals = false
): string {
  if (amount === undefined || amount === null || amount === "") {
    return "—";
  }

  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(num)) return "—";

  const symbol = currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : currency === "GBP" ? "£" : `${currency} `;

  const formattedNum = showDecimals
    ? num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.round(num).toLocaleString("en-IN");

  return `${symbol}${formattedNum}`;
}
