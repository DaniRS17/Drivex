"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import {
  MapPin,
  CarFront,
  Search,
  ArrowUpRight,
  Users,
  Settings2,
  ArrowUpDown,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { fleet, places, categories, type Car } from "@/data/catalog";
import { today, addDays, duration, money, orderFleet } from "@/lib/quote";
import { Dates, type Range } from "./Calendar";
import { Reservation } from "./Reservation";
import "./reservations.css";

export function Catalog() {
  const [range, setRange] = useState<Range>({ start: "", end: "" });
  const [place, setPlace] = useState(places[0]);
  const [category, setCategory] = useState("Todos");
  const [order, setOrder] = useState("Recomendados");
  const [choice, setChoice] = useState<{ car: Car; detail: boolean } | null>(
    null,
  );
  const reduce = useReducedMotion();
  const list = orderFleet(fleet, category, order);
  const days = duration(range.start, range.end, today());
  useEffect(() => {
    const t = today();
    setRange({ start: addDays(t, 1), end: addDays(t, 4) });
  }, []);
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
          <Dates range={range} onChange={setRange} />
          <label className="kind">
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
            <Search size={18} />
            Buscar autos
          </button>
        </form>
      </div>
      <section className="wrap" id="flota">
        <div className="eyebrow">Colección DriveX</div>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h2>Nuestra flota</h2>
          <label className="sort">
            <ArrowUpDown size={17} />
            <select
              aria-label="Ordenar vehículos"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            >
              {[
                "Recomendados",
                "Menor precio",
                "Mayor precio",
                "Más asientos",
              ].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="filters mt-7 flex flex-wrap gap-2">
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
        <p className="summary" aria-live="polite">
          {list.length} {list.length === 1 ? "modelo" : "modelos"} · {place} ·{" "}
          {days} {days === 1 ? "día" : "días"} de alquiler
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((car) => (
            <motion.article
              key={car.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <button
                className="picture block w-full"
                aria-label={"Ver " + car.name}
                onClick={() => setChoice({ car, detail: true })}
              >
                <Image
                  src={"/autos/" + car.id + ".jpg"}
                  alt={car.name}
                  fill
                  unoptimized
                />
                <span>{car.category}</span>
              </button>
              <div className="details">
                <h3>{car.name}</h3>
                <p className="flex items-center gap-2">
                  <Users size={16} />
                  {car.seats} asientos <Settings2 className="ml-3" size={16} />
                  {car.transmission}
                </p>
                <div className="price flex items-center justify-between gap-1">
                  <div>
                    <strong>{money(car.rate)}</strong> / día
                  </div>
                  {days > 0 && <small>Total {money(car.rate * days)}</small>}
                </div>
                <div className="actions">
                  <button onClick={() => setChoice({ car, detail: true })}>
                    Ver detalle
                  </button>
                  <button
                    className="gold"
                    onClick={() => setChoice({ car, detail: false })}
                  >
                    Reservar <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="summary">
          Modelos, características y tarifas de ejemplo. Disponibilidad sujeta a
          confirmación.
        </p>
      </section>
      {choice && (
        <Reservation
          {...choice}
          range={range}
          setRange={setRange}
          place={place}
          setPlace={setPlace}
          close={() => setChoice(null)}
        />
      )}
    </>
  );
}
