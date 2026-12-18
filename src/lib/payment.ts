export function cardBrand(bin: string) {
  if (/^4/.test(bin)) return "Visa";
  if (
    /^(5[1-5]|503175)/.test(bin) ||
    (+bin.slice(0, 4) >= 2221 && +bin.slice(0, 4) <= 2720)
  )
    return "Mastercard";
  if (/^3[47]/.test(bin)) return "American Express";
  if (/^3(?:0[0-5]|[68])/.test(bin)) return "Diners Club";
  return "";
}

export function paymentStatus(
  p: {
    status?: string;
    id?: number;
    transaction_amount?: number;
    currency_id?: string;
    external_reference?: string;
    live_mode?: boolean;
  },
  amount: number,
  ref: string,
  live: boolean,
) {
  if (p.status === "rejected") return "rejected";
  return p.status === "approved" &&
    p.id &&
    p.transaction_amount === amount &&
    p.currency_id === "PEN" &&
    p.external_reference === ref &&
    p.live_mode === live
    ? "approved"
    : "pending";
}
