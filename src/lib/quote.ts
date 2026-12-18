const day = 86400000;
export function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Lima" }).format(
    new Date(),
  );
}
export function addDays(date: string, n: number) {
  return new Date(Date.parse(date) + n * day).toISOString().slice(0, 10);
}
export function duration(start: string, end: string, min: string) {
  const days = (Date.parse(end) - Date.parse(start)) / day;
  return start >= min && Number.isInteger(days) && days > 0 ? days : 0;
}
export const money = (amount: number) =>
  "S/ " +
  amount.toLocaleString("es-PE", {
    maximumFractionDigits: 2,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });
export const formatDate = (date: string) => date.split("-").reverse().join("/");
export const number = (process.env.NEXT_PUBLIC_WHATSAPP || "").trim();
export function whatsapp(text: string) {
  return (
    "https://wa.me/" +
    (/^\d{8,15}$/.test(number) ? number : "") +
    "?text=" +
    encodeURIComponent(text)
  );
}

export function orderFleet<
  T extends { rate: number; seats: number; category: string },
>(cars: T[], category: string, order: string) {
  const filtered = cars.filter(
    (c) => category === "Todos" || category === c.category,
  );
  if (order === "Menor precio")
    return filtered.sort((a, b) => (a.rate || Infinity) - (b.rate || Infinity));
  if (order === "Mayor precio") return filtered.sort((a, b) => b.rate - a.rate);
  if (order === "Más asientos")
    return filtered.sort((a, b) => b.seats - a.seats);
  return filtered;
}
