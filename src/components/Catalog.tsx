"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  CarFront,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Search,
  Settings2,
  Users,
  X,
} from "lucide-react";
import { categories, places, fleet, type Car } from "@/data/catalog";
import {
  today,
  duration,
  addDays,
  formatDate,
  money,
  number,
  whatsapp,
} from "@/lib/quote";

export function Catalog() {
  const [min, setMin] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [place, setPlace] = useState(places[0]);
  const [category, setCategory] = useState(categories[0]);
  const [car, select] = useState<Car | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const days = duration(start, end, min);
  const message = car
    ? "Hola, DriveX. Quisiera consultar disponibilidad del " +
      car.name +
      " para " +
      place +
      ".\nDel " +
      formatDate(start) +
      " al " +
      formatDate(end) +
      " (" +
      days +
      " días).\nTotal estimado " +
      money(days * car.rate) +
      ". ¿Me confirman el precio y los requisitos?"
    : "";
  useEffect(() => {
    const d = today();
    setMin(d);
    setStart(addDays(d, 1));
    setEnd(addDays(d, 4));
  }, []);
  useEffect(() => {
    if (car) dialog.current?.showModal();
  }, [car]);
  function changeStart(value: string) {
    setStart(value);
    if (value && end <= value) setEnd(addDays(value, 1));
  }
  function open(item: Car) {
    if (!days || start < today()) {
      setMin(today());
      document.querySelector("form")?.reportValidity();
      location.hash = "cotizar";
      return;
    }
    setCopied(false);
    setError(false);
    select(item);
  }
  return (
    <>
      <div className="wrap booking" id="cotizar">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById("flota")?.scrollIntoView();
          }}
        >
          <label>
            <span>
              <MapPin />
              Lugar de entrega
            </span>
            <select value={place} onChange={(e) => setPlace(e.target.value)}>
              {places.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label>
            <span>
              <CalendarDays />
              Recojo
            </span>
            <input
              required
              type="date"
              min={min}
              value={start}
              onChange={(e) => changeStart(e.target.value)}
            />
          </label>
          <label>
            <span>
              <CalendarDays />
              Devolución
            </span>
            <input
              required
              type="date"
              min={start ? addDays(start, 1) : min}
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </label>
          <label>
            <span>
              <CarFront />
              Tipo de auto
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <button className="gold">
            <Search size={19} />
            Buscar autos
          </button>
        </form>
      </div>
      <section id="flota" className="wrap">
        <div className="eyebrow">Colección DriveX</div>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2>Nuestra flota</h2>
          <div className="filters flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <p className="summary" aria-live="polite">
          {days
            ? place +
              " · " +
              days +
              (days === 1 ? " día" : " días") +
              " de alquiler"
            : "Revisa las fechas para cotizar."}
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {fleet
            .filter((c) => category === "Todos" || c.category === category)
            .map((item) => (
              <motion.article
                key={item.id}
                initial={reduce ? false : { y: 22, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="picture">
                  <Image
                    src={"/autos/" + item.id + ".jpg"}
                    alt={item.name}
                    fill
                    unoptimized
                  />
                  <span>{item.category}</span>
                </div>
                <div className="details">
                  <h3>{item.name}</h3>
                  <p className="flex gap-2 items-center">
                    <Users size={16} />
                    {item.seats} asientos{" "}
                    <Settings2 className="ml-3" size={16} />
                    {item.transmission}
                  </p>
                  <div className="price flex items-center justify-between gap-2">
                    <div>
                      <strong>{money(item.rate)}</strong> / día
                      <br />
                      {days > 0 && (
                        <small>Total est. {money(days * item.rate)}</small>
                      )}
                    </div>
                    <button onClick={() => open(item)}>
                      Cotizar <ArrowUpRight size={17} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
        </div>
        <p className="summary">
          Fotos, vehículos y tarifas de ejemplo. La agencia debe confirmar el
          precio final y la disponibilidad.
        </p>
      </section>
      <dialog
        data-lenis-prevent
        ref={dialog}
        onClose={() => select(null)}
        aria-labelledby="quote-title"
      >
        <div className="flex items-center justify-between">
          <div className="eyebrow">Tu cotización</div>
          <button aria-label="Cerrar" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <h3 id="quote-title">{car?.name}</h3>
        <p>
          {place}
          <br />
          {formatDate(start)} — {formatDate(end)}
        </p>
        <div className="price flex justify-between">
          <span>
            {days} × {money(car?.rate ?? 0)}
          </span>
          <strong>{money(days * (car?.rate ?? 0))}</strong>
        </div>
        <p>
          Total estimado. La consulta no confirma una reserva.{" "}
          {!/^\d{8,15}$/.test(number) &&
            "Selecciona el contacto de la agencia al abrir WhatsApp."}
        </p>
        <a
          className="gold w-full"
          href={whatsapp(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={19} />
          Consultar por WhatsApp
        </a>
        <button
          className="copy"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(message);
              setCopied(true);
            } catch {
              setError(true);
            }
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copiado" : "Copiar cotización"}
        </button>
        {error && (
          <textarea
            readOnly
            value={message}
            aria-label="Cotización para copiar"
          />
        )}
      </dialog>
    </>
  );
}
