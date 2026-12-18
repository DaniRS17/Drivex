"use client";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Truck,
  Users,
  Settings2,
  Fuel,
  Briefcase,
  MessageCircle,
  Copy,
  Check,
} from "lucide-react";
import { type Car, pickupPoints, deliveryOption } from "@/data/catalog";
import {
  duration,
  formatDate,
  today,
  money,
  whatsapp,
  number,
} from "@/lib/quote";
import { Dates, type Range } from "./Calendar";

type Props = {
  car: Car;
  detail: boolean;
  place: string;
  setPlace: (p: string) => void;
  range: Range;
  setRange: (v: Range) => void;
  close: () => void;
};
export function Reservation({
  car,
  detail,
  place,
  setPlace,
  range,
  setRange,
  close,
}: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, next] = useState(detail ? 0 : 1);
  const [pickup, remember] = useState(
    place === deliveryOption ? pickupPoints[0] : place,
  );
  const [address, edit] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [copied, copy] = useState(false);
  const [fallback, manual] = useState(false);
  const delivery = place === deliveryOption;
  const days = duration(range.start, range.end, today());
  const total = money(car.rate * days);
  const dateLabel = formatDate(range.start) + " — " + formatDate(range.end);
  const length = days + (days === 1 ? " día" : " días");
  const location = delivery
    ? "Delivery: " + (address.trim() || "Por indicar")
    : "Recojo: " + place;
  const msg = [
    "Hola, DriveX. Quisiera solicitar una reserva.",
    car.name,
    dateLabel,
    length,
    location,
    money(car.rate) + " por día",
    "Total estimado: " + total + (delivery ? " + delivery por confirmar" : ""),
    name.trim(),
    email.trim(),
    phone.trim(),
    "¿Pueden confirmar la disponibilidad y el precio final?",
  ].join("\n");
  const hasNumber = /^\d{8,15}$/.test(number);
  useEffect(() => {
    dlg.current?.showModal();
  }, []);
  useEffect(() => {
    dlg.current?.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
    copy(false);
    manual(false);
  }, [step]);
  const photo = (
    <div className="reserve-photo">
      <Image
        fill
        unoptimized
        src={"/autos/" + car.id + ".jpg"}
        alt={car.name}
      />
    </div>
  );
  return (
    <dialog
      data-lenis-prevent
      className="reservation"
      aria-labelledby="reserve-title"
      ref={dlg}
      onClose={(event) => { if (event.target === event.currentTarget) close(); }}
    >
      <div className="res-top">
        {step > (detail ? 0 : 1) ? (
          <button onClick={() => next(step - 1)}>
            <ArrowLeft size={17} /> Atrás
          </button>
        ) : (
          <button onClick={() => dlg.current?.close()}>
            <ArrowLeft size={17} /> Flota
          </button>
        )}
        <span>
          Drive<b>X</b>
        </span>
        <button
          aria-label="Cerrar reserva"
          onClick={() => dlg.current?.close()}
        >
          <X size={22} />
        </button>
      </div>
      <div className="res-columns">
        <div>
          <div className="eyebrow">
            {step === 0 ? car.category : "Reserva · Paso " + step + " de 3"}
          </div>
          <h2 ref={heading} tabIndex={-1} id="reserve-title">
            {
              [
                car.name,
                "Fechas y entrega",
                "Tus datos",
                "Revisa tu solicitud",
              ][step]
            }
          </h2>
          {step === 0 && (
            <>
              {photo}
              <p>{car.description}</p>
              <div className="specs">
                <span>
                  <Users />
                  {car.seats} asientos
                </span>
                <span>
                  <Settings2 />
                  {car.transmission}
                </span>
                <span>
                  <Fuel />
                  {car.fuel}
                </span>
                <span>
                  <Briefcase />
                  {car.bags} {car.bags === 1 ? "maleta" : "maletas"}
                </span>
              </div>
              <p>
                Ficha referencial. Confirma con la agencia el equipamiento de la
                unidad.
              </p>
            </>
          )}
          {step < 2 && (
            <>
              <div className="res-dates">
                <Dates range={range} onChange={setRange} />
              </div>
              {!days && <p>Vuelve a seleccionar las fechas de alquiler.</p>}
            </>
          )}
          {step === 0 && (
            <button
              className="gold w-full"
              disabled={!days}
              onClick={() => next(1)}
            >
              Reservar <ArrowRight size={18} />
            </button>
          )}
          {step === 1 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                next(2);
              }}
            >
              <fieldset>
                <legend>¿Cómo quieres recibir el auto?</legend>
                <div className="methods">
                  <button
                    type="button"
                    aria-pressed={!delivery}
                    onClick={() => setPlace(pickup)}
                  >
                    <MapPin />
                    Recojo en sede
                  </button>
                  <button
                    type="button"
                    aria-pressed={delivery}
                    onClick={() => setPlace(deliveryOption)}
                  >
                    <Truck />
                    Delivery
                  </button>
                </div>
              </fieldset>
              {delivery ? (
                <label>
                  Dirección de entrega y distrito
                  <input
                    required
                    autoComplete="street-address"
                    value={address}
                    placeholder="Av. Larco 123, Miraflores"
                    onChange={(e) => edit(e.target.value)}
                    maxLength={180}
                    pattern=".*\S.{4,}\S.*"
                    title="Indica la calle, número y distrito"
                  />
                </label>
              ) : (
                <label>
                  Punto de recojo
                  <select
                    value={pickup}
                    onChange={(e) => {
                      remember(e.target.value);
                      setPlace(e.target.value);
                    }}
                  >
                    {pickupPoints.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>
              )}
              <button className="gold" disabled={!days}>
                Continuar <ArrowRight size={18} />
              </button>
            </form>
          )}
          {step === 2 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                next(3);
              }}
            >
              <label>
                Nombres y apellidos
                <input
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  maxLength={110}
                  pattern=".*\S+\s+\S+.*"
                  title="Escribe tu nombre y apellido"
                  placeholder="Nombre completo"
                />
              </label>
              <label>
                Correo electrónico
                <input
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@ejemplo.com"
                />
              </label>
              <label>
                Número de celular
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="(?:[+]?\d[ ]*){7,15}"
                  maxLength={24}
                  title="Ingresa de 7 a 15 dígitos con prefijo internacional opcional"
                  placeholder="+51 987 654 321"
                />
              </label>
              <small>
                Estos datos quedan en esta ventana hasta que cierres la reserva.
                Podrás revisarlos antes de compartirlos.
              </small>
              <button className="gold">
                Revisar reserva <ArrowRight size={18} />
              </button>
            </form>
          )}
          {step === 3 && (
            <>
              <div className="customer">
                <strong>{name}</strong>
                <br />
                {email}
                <br />
                {phone}
              </div>
              <button className="edit" onClick={() => next(2)}>
                Editar datos
              </button>
              <p>
                Copia la solicitud y pégala en WhatsApp.{" "}
                {hasNumber
                  ? ""
                  : "Elige el contacto de la agencia y verifica el destinatario. "}
                La reserva queda pendiente hasta recibir confirmación.
              </p>
              <button
                className="outline-btn w-full"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(msg);
                    copy(true);
                  } catch {
                    manual(true);
                  }
                }}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? "Solicitud copiada" : "Copiar solicitud completa"}
              </button>
              {fallback && (
                <textarea
                  aria-label="Copia la solicitud manualmente"
                  readOnly
                  value={msg}
                  onFocus={(e) => e.target.select()}
                />
              )}
              <a
                className="gold w-full mt-3"
                href={
                  hasNumber
                    ? "https://wa.me/" + number
                    : whatsapp(
                        "Hola, DriveX. Quisiera consultar por " +
                          car.name +
                          ".",
                      )
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                Abrir WhatsApp
              </a>
              <small>
                Solo la copia incluye tus datos personales. Pégala en el chat
                antes de enviar.
              </small>
            </>
          )}
        </div>
        <aside aria-label="Resumen de la reserva">
          <h3>Resumen de la reserva</h3>
          {step > 0 && photo}
          <strong>{car.name}</strong>
          <dl>
            <dt>Recojo</dt>
            <dd>{formatDate(range.start)}</dd>
            <dt>Devolución</dt>
            <dd>{formatDate(range.end)}</dd>
            <dt>Duración</dt>
            <dd>{length}</dd>
            <dt>{delivery ? "Delivery" : "Punto de recojo"}</dt>
            <dd>{delivery ? address.trim() || "Por indicar" : place}</dd>
            <dt>Precio por día</dt>
            <dd>{money(car.rate)}</dd>
            {delivery && (
              <>
                <dt>Envío</dt>
                <dd>Por confirmar</dd>
              </>
            )}
          </dl>
          <div className="res-total" aria-live="polite">
            Total estimado <b>{total}</b>
          </div>
          <small>
            {delivery ? "El delivery se cotiza aparte. " : ""}Tarifa de ejemplo
            sujeta a disponibilidad.
          </small>
          {step > 1 && (
            <button className="edit" onClick={() => next(1)}>
              Editar fechas y entrega
            </button>
          )}
        </aside>
      </div>
    </dialog>
  );
}
