"use client";
import { useState, useRef, useEffect } from "react";
import Script from "next/script";
import { CreditCard, LoaderCircle, LockKeyhole, Wifi } from "lucide-react";
import { money } from "@/lib/quote";
import { cardBrand, demoCards, groupDemo, demoPrefix } from "@/lib/payment";
import "./payment.css";

type Config = { mode: "test" | "demo" | "live" | "off"; key?: string };
type Booking = {
  carId: number;
  start: string;
  end: string;
  amount: number;
  name: string;
  email: string;
  phone: string;
  delivery: boolean;
  address: string;
  place: string;
};
type Controller = { unmount: () => void };
type SDK = new (
  key: string,
  opts: { locale: string },
) => {
  bricks: () => {
    create: (type: string, id: string, settings: object) => Promise<Controller>;
  };
};
function Reveal({ value }: { value: string }) {
  return (
    <>
      {[...value].map((letter, i) => (
        <i key={i + letter}>{letter}</i>
      ))}
    </>
  );
}

export function Payment({
  booking,
  lock,
  finish,
}: {
  booking: Booking;
  lock: (value: boolean) => void;
  finish: () => void;
}) {
  const [config, configure] = useState<Config>();
  const [ready, loaded] = useState(false);
  const [brand, setBrand] = useState("");
  const [sample, pick] = useState("");
  const [expiry, expires] = useState("");
  const [security, code] = useState("");
  const [back, flip] = useState(false);
  const [holder, setHolder] = useState("");
  const [hint, guide] = useState("");
  const cvv = sample.startsWith("37") ? "1234" : "123";
  function update(
    raw: string,
    allowed: string[],
    apply: (value: string) => void,
  ) {
    const next = demoPrefix(raw, allowed);
    if (next === null) {
      guide("Usa únicamente los datos de prueba indicados.");
      return;
    }
    guide("");
    apply(next);
  }
  const [phase, change] = useState("idle");
  const [receipt, save] = useState("");
  const [error, warn] = useState("");
  const billing = useRef<HTMLFormElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [order] = useState(() => booking);
  const ref = useRef("");
  const demo = config?.mode === "demo";
  const real = config?.mode === "live";
  const amount = money(order.amount);
  const processing = phase === "busy";
  const done =
    phase === "preview" || phase === "approved" || phase === "pending";
  useEffect(() => {
    if (!processing || !demo) return;
    const id = window.setTimeout(() => change("preview"), 4000);
    return () => window.clearTimeout(id);
  }, [processing, demo]);
  useEffect(() => {
    fetch("/api/payment", { cache: "no-store" })
      .then((r) => r.json())
      .then(configure)
      .catch(() => configure({ mode: "off" }));
  }, []);
  useEffect(() => {
    if (done || processing || error)
      panel.current?.scrollIntoView({ block: "start" });
  }, [phase, error, done, processing]);
  useEffect(() => {
    if (!ready || !config?.key || done) return;
    let stopped = false;
    let controller: Controller | undefined;
    const MP = (window as Window & { MercadoPago?: SDK }).MercadoPago;
    const unavailable = () => {
      if (!stopped)
        warn(
          "No se pudo cargar Mercado Pago. Vuelve al paso anterior para solicitar la reserva.",
        );
    };
    if (!MP) {
      unavailable();
      return;
    }
    async function submit(form: unknown) {
      if (stopped || busy.current) return;
      const el = billing.current;
      if (!el?.reportValidity()) throw new Error("Facturación incompleta");
      const fields = new FormData(el);
      busy.current = true;
      lock(true);
      change("busy");
      warn("");
      ref.current = crypto.randomUUID();
      try {
        const result = await fetch("/api/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(24000),
          body: JSON.stringify({
            ...order,
            form,
            street: fields.get("street"),
            city: fields.get("city"),
            ref: ref.current,
          }),
        });
        const data = await result.json();
        if (result.ok && data.status === "approved" && data.id) {
          save(data.id);
          change("approved");
          return;
        }
        if (["invalid", "rejected", "disabled"].includes(data.status)) {
          busy.current = false;
          lock(false);
          change("idle");
          warn(
            data.status === "rejected"
              ? "Pago rechazado. Revisa tus datos o usa otra tarjeta."
              : "Revisa los datos y el importe antes de continuar.",
          );
          return;
        }
      } catch {
        /* No repetir automáticamente ante una respuesta incierta. */
      }
      change("pending");
    }
    try {
      const mp = new MP(config.key, { locale: "es-PE" });
      mp.bricks()
        .create("cardPayment", "dx-brick", {
          initialization: {
            amount: order.amount,
            payer: { email: order.email },
          },
          customization: { visual: { style: { theme: "dark" } } },
          callbacks: {
            onReady: () => {},
            onSubmit: submit,
            onBinChange: (bin: string) =>
              setBrand(cardBrand(String(bin || ""))),
            onError: (e: { type: string }) => {
              if (e.type === "critical") unavailable();
            },
          },
        })
        .then((c) => {
          if (stopped) c.unmount();
          else controller = c;
        })
        .catch(unavailable);
    } catch {
      unavailable();
    }
    return () => {
      stopped = true;
      controller?.unmount();
    };
  }, [config, ready, done, order, lock]);
  const label = demo ? cardBrand(sample.replaceAll(" ", "")) : brand;
  return (
    <div className="dx-payment" ref={panel}>
      {!config && <p role="status">Preparando el pago…</p>}
      {config?.mode === "off" && (
        <p>
          Pago no disponible. Vuelve a la revisión para solicitar tu reserva por
          WhatsApp.
        </p>
      )}
      {config &&
        config.mode !== "off" &&
        (done ? (
          <div role="status" className="dx-result">
            {phase !== "pending" ? (
              <>
                {!real && (
                  <div className="dx-badge">Modo de prueba · Sin cobro</div>
                )}
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="48" pathLength="1" />
                  <path d="M36 61 L53 78 L85 43" pathLength="1" />
                </svg>
                <h3>Pago Exitoso</h3>
                <strong>{amount}</strong>
                {real && (
                  <p>
                    Guarda tu número de operación. La agencia debe confirmar la
                    disponibilidad.
                  </p>
                )}
                {receipt && <small>Operación {receipt}</small>}
              </>
            ) : (
              <>
                <h3>Pago por verificar</h3>
                <p>
                  Evita pagar nuevamente. Consulta con DriveX e indica este
                  código.
                </p>
                <small>{ref.current}</small>
              </>
            )}
            <button className="gold w-full mt-5" onClick={finish}>
              Finalizar
            </button>
          </div>
        ) : demo && processing ? (
          <div role="status" className="dx-wait">
            <div className="dx-badge">Modo de prueba · Sin cobro</div>
            <div className="dx-ring">DX</div>
            <h3>Procesando pago…</h3>
            <div className="dx-line" />
          </div>
        ) : (
          <>
            <div className="dx-notice">
              <LockKeyhole size={18} />
              {real
                ? "Mercado Pago · Solo alquiler. La disponibilidad se confirma por separado."
                : demo
                  ? "Modo de prueba · Sin cobro. Usa solo datos ficticios."
                  : "Modo de prueba de Mercado Pago. Usa solo datos de prueba."}
            </div>
            {processing && (
              <p role="status">
                <LoaderCircle className="inline animate-spin" size={18} />{" "}
                Procesando pago…
              </p>
            )}
            {error && <p role="alert">{error}</p>}
            {demo && (
              <details className="dx-guide">
                <summary>Ver tarjetas de prueba</summary>
                {demoCards.map((n) => (
                  <div key={n}>
                    {cardBrand(n)} · <code>{groupDemo(n)}</code>
                  </div>
                ))}
                <div>Vencimiento 11/30 · CVV 123 (Amex 1234)</div>
              </details>
            )}
            <div
              className={"dx-turn" + (back ? " dx-back" : "")}
              aria-hidden="true"
            >
              <div className="dx-card">
                <div>
                  <b>DriveX</b>
                  <strong key={label}>{label || "Tarjeta"}</strong>
                </div>
                <div>
                  <CreditCard size={28} />
                  <Wifi size={19} />
                </div>
                <span>
                  <Reveal value={groupDemo(sample, true)} />
                </span>
                <div>
                  <small>
                    <Reveal value={demo ? holder || "TITULAR" : "ALQUILER"} />
                  </small>
                  {demo ? (
                    <b>
                      <Reveal
                        value={expiry.padEnd(4, "•").replace(/^(.{2})/, "$1/")}
                      />
                    </b>
                  ) : (
                    <b>{amount}</b>
                  )}
                </div>
              </div>
              {demo && (
                <div className="dx-card dx-reverse">
                  <b>DriveX</b>
                  <div className="dx-stripe" />
                  <div>
                    CVV{" "}
                    <strong>
                      <Reveal
                        value={"●"
                          .repeat(security.length)
                          .padEnd(cvv.length, "○")}
                      />
                    </strong>
                  </div>
                </div>
              )}
            </div>
            <form
              ref={billing}
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault();
                if (!demo || busy.current) return;
                busy.current = true;
                lock(true);
                change("busy");
                pick("");
                code("");
                expires("");
                setHolder("");
              }}
            >
              {demo && (
                <>
                  <label>
                    Número de tarjeta de prueba
                    <input
                      required
                      inputMode="numeric"
                      placeholder="0000 0000 0000 0000"
                      autoComplete="off"
                      value={groupDemo(sample)}
                      pattern={sample.startsWith("37") ? ".{17}" : ".{19}"}
                      title="Completa un número de prueba"
                      onChange={(e) =>
                        update(e.target.value, demoCards, (v) => {
                          if (v.startsWith("37") !== sample.startsWith("37"))
                            code("");
                          pick(v);
                        })
                      }
                    />
                  </label>
                  <div className="methods">
                    <label>
                      Vencimiento
                      <input
                        required
                        placeholder="MM/AA"
                        inputMode="numeric"
                        pattern="11/30"
                        value={
                          expiry.length > 2
                            ? expiry.slice(0, 2) + "/" + expiry.slice(2)
                            : expiry
                        }
                        onChange={(e) =>
                          update(e.target.value, ["1130"], expires)
                        }
                      />
                    </label>
                    <label>
                      CVV
                      <input
                        required
                        type="password"
                        autoComplete="new-password"
                        placeholder={cvv.length === 3 ? "•••" : "••••"}
                        inputMode="numeric"
                        pattern={cvv}
                        value={security}
                        onFocus={() => flip(true)}
                        onBlur={() => flip(false)}
                        onChange={(e) => update(e.target.value, [cvv], code)}
                      />
                    </label>
                  </div>
                  <div className="dx-help" aria-live="polite">
                    {hint && <div role="alert">{hint}</div>}Prueba con{" "}
                    {groupDemo(
                      demoCards.find((n) => n.startsWith(sample)) ||
                        demoCards[0],
                    )}{" "}
                    · 11/30 · CVV {cvv}
                  </div>
                  <label>
                    Nombre del titular
                    <input
                      required
                      pattern=".*\S.*"
                      placeholder="Nombre y apellido ficticios"
                      value={holder}
                      maxLength={60}
                      onChange={(e) => setHolder(e.target.value)}
                    />
                  </label>
                </>
              )}
              <h3>Datos de facturación</h3>
              <label>
                Dirección
                <input
                  name="street"
                  required
                  maxLength={140}
                  pattern=".*\S.*"
                  placeholder="Calle y número"
                />
              </label>
              <label>
                Ciudad y distrito
                <input
                  name="city"
                  required
                  maxLength={100}
                  pattern=".*\S.*"
                  placeholder="Lima, Miraflores"
                />
              </label>
              {demo && (
                <button className="gold" disabled={processing}>
                  <LockKeyhole size={17} /> Realizar pago · {amount}
                </button>
              )}
            </form>
            {!demo && (
              <>
                <Script
                  src="https://sdk.mercadopago.com/js/v2"
                  onReady={() => loaded(true)}
                  onError={() => warn("No se pudo cargar la pasarela de pago.")}
                />
                <div id="dx-brick" className="mt-5" inert={processing} />
              </>
            )}
          </>
        ))}
    </div>
  );
}
