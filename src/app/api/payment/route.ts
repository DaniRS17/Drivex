import { fleet } from "@/data/catalog";
import { duration, today } from "@/lib/quote";
import { paymentStatus } from "@/lib/payment";

function config() {
  const mode = process.env.MP_MODE;
  const key = process.env.MP_PUBLIC_KEY;
  if (!mode || mode === "demo") return { mode: "demo" };
  if (!key || !process.env.MP_ACCESS_TOKEN || !["test", "live"].includes(mode))
    return { mode: "off" };
  if (
    mode === "test" &&
    (!key.startsWith("TEST-") ||
      !process.env.MP_ACCESS_TOKEN.startsWith("TEST-"))
  )
    return { mode: "off" };
  return { mode, key };
}
const reply = (status: string, code = 200) =>
  Response.json(
    { status },
    { status: code, headers: { "Cache-Control": "no-store" } },
  );
export function GET() {
  return Response.json(config(), { headers: { "Cache-Control": "no-store" } });
}
const valid = (v: unknown, max: number) =>
  typeof v === "string" && !!v.trim() && v.length <= max;
function date(v: string) {
  return (
    typeof v === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(v) &&
    Number.isFinite(Date.parse(v)) &&
    new Date(v).toISOString().startsWith(v)
  );
}
export async function POST(request: Request) {
  const { mode } = config();
  if (mode !== "live" && mode !== "test") return reply("disabled", 403);
  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    Number(request.headers.get("content-length")) > 16000
  )
    return reply("invalid", 400);
  const b = await request.json().catch(() => null);
  const car = fleet.find((c) => c.id === b?.carId);
  if (!car?.rate || !date(b.start) || !date(b.end))
    return reply("invalid", 400);
  const amount = car.rate * duration(b.start, b.end, today());
  const f = b.form;
  const email = f?.payer?.email;
  if (
    !amount ||
    amount !== b.amount ||
    Number(f?.transaction_amount) !== amount ||
    !valid(b.ref, 36) ||
    !/^([0-9a-f]{8}-)[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(
      b.ref,
    ) ||
    !valid(f.token, 200) ||
    !valid(f.payment_method_id, 50) ||
    !valid(email, 160) ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    !Number.isInteger(+f.installments) ||
    +f.installments < 1 ||
    +f.installments > 48 ||
    !valid(b.name, 110) ||
    !valid(b.email, 160) ||
    !valid(b.phone, 24) ||
    !valid(b.place, 150) ||
    !valid(b.street, 140) ||
    !valid(b.city, 100) ||
    typeof b.delivery !== "boolean" ||
    (b.delivery && !valid(b.address, 180))
  )
    return reply("invalid", 400);
  const doc = f.payer.identification;
  const body = {
    transaction_amount: amount,
    token: f.token,
    installments: +f.installments,
    payment_method_id: f.payment_method_id,
    issuer_id: f.issuer_id ? String(f.issuer_id) : undefined,
    external_reference: b.ref,
    description: "DriveX · " + car.name + " · " + b.start + " / " + b.end,
    payer: {
      email,
      identification:
        valid(doc?.type, 20) && valid(doc?.number, 30)
          ? { type: doc.type, number: doc.number }
          : undefined,
    },
    metadata: {
      vehicle_id: car.id,
      start: b.start,
      end: b.end,
      customer: b.name,
      contact_email: b.email,
      phone: b.phone,
      location: b.place,
      delivery: b.delivery,
      delivery_address: b.delivery ? b.address : "",
      billing_address: b.street,
      billing_city: b.city,
    },
  };
  try {
    const res = await fetch("https://api.mercadopago.com/v1/payments", {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(18000),
      headers: {
        Authorization: "Bearer " + process.env.MP_ACCESS_TOKEN,
        "Content-Type": "application/json",
        "X-Idempotency-Key": b.ref,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok)
      return reply(
        res.status === 400 ? "invalid" : "pending",
        res.status === 400 ? 400 : 502,
      );
    const payment = await res.json();
    const status = paymentStatus(payment, amount, b.ref, mode === "live");
    return Response.json({
      status,
      id: status === "approved" ? String(payment.id) : undefined,
    });
  } catch {
    return reply("pending", 502);
  }
}
