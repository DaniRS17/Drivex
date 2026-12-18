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

export const demoCards = [
  "4009175332806176",
  "5031755734530604",
  "371180303257522",
];
export function groupDemo(value: string, mask = false) {
  const amex = value.startsWith("37");
  const digits = mask ? value.padEnd(amex ? 15 : 16, "•") : value;
  return (
    amex
      ? [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10)]
      : digits.match(/.{1,4}/g) || []
  )
    .filter(Boolean)
    .join(" ");
}
export function demoPrefix(raw: string, allowed: string[]) {
  const digits = raw.replace(/\D/g, "");
  return allowed.some((n) => n.startsWith(digits)) ? digits : null;
}
