"use client";
import { useState, useEffect } from "react";
import { VehicleImage } from "./VehicleImage";
import { Locations, places, departments, districts } from "./Locations";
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
import { fleet, groups, categories, type Car } from "@/data/catalog";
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
  const [expanded, expand] = useState(false);
  const [term, search] = useState("");
  const [limit, show] = useState(12);
  function browse(type: string) {
    setCategory(type);
    expand(true);
    show(12);
    search("");
    requestAnimationFrame(() =>
      document.getElementById("flota")?.scrollIntoView(),
    );
  }
  const normalize = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase();
  const list = orderFleet(fleet, category, order).filter((c) =>
    normalize(c.name).includes(normalize(term)),
  );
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
            browse(category);
          }}
        >
          <label>
            <span>
              <MapPin />
              Zona de entrega
            </span>
            <select value={place} onChange={(e) => setPlace(e.target.value)}>
              <Locations />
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
          <h2>
            {expanded
              ? category === "Todos"
                ? "Toda la flota"
                : category
              : "¿Qué vehículo necesitas?"}
          </h2>
          <button
            className="browse"
            onClick={() => (expanded ? expand(false) : browse("Todos"))}
          >
            {expanded ? "Volver a categorías" : "Ver toda la flota"}{" "}
            <ArrowUpRight size={18} />
          </button>
        </div>
        {!expanded ? (
          <div className="groups">
            {groups.map(([name, caption, photo]) => {
              const models = fleet.filter((c) => c.category === name);
              const rate = Math.min(
                ...models.filter((c) => c.rate).map((c) => c.rate),
              );
              return (
                <button
                  key={name}
                  className="group-tile"
                  onClick={() => browse(name)}
                >
                  <div className="group-img">
                    <VehicleImage photo={photo} />
                  </div>
                  <div className="group-body">
                    <h3>{name}</h3>
                    <p>{caption}</p>
                    <div className="group-end">
                      <div>
                        <small>Desde</small>
                        <strong>{money(rate)}</strong> / día
                      </div>
                      <ArrowUpRight />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <>
            <div className="catalog-tools">
              <label className="finder">
                <Search size={17} />
                <input
                  aria-label="Buscar marca o modelo"
                  type="search"
                  value={term}
                  placeholder="Marca o modelo"
                  onChange={(e) => {
                    search(e.target.value);
                    show(12);
                  }}
                />
              </label>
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
                  onClick={() => browse(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="summary" aria-live="polite">
              {list.length} {list.length === 1 ? "modelo" : "modelos"} · {place}{" "}
              · {days} {days === 1 ? "día" : "días"} de alquiler
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, limit).map((car) => (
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
                    <VehicleImage car={car} />
                    <span>{car.category}</span>
                  </button>
                  <div className="details">
                    <h3>{car.name}</h3>
                    <p className="flex items-center gap-2">
                      <Users size={16} />
                      {car.seats} asientos{" "}
                      <Settings2 className="ml-3" size={16} />
                      {car.transmission}
                    </p>
                    <div className="price flex items-center justify-between gap-1">
                      <div>
                        {car.rate ? (
                          <>
                            <strong>{money(car.rate)}</strong> / día
                          </>
                        ) : (
                          <strong>Consultar</strong>
                        )}
                      </div>
                      {days > 0 && car.rate > 0 && (
                        <small>Total {money(car.rate * days)}</small>
                      )}
                    </div>
                    <small className="basis">
                      {car.rate
                        ? car.estimate
                          ? "Estimación por modelo similar"
                          : "Referencia de mercado"
                        : "Tarifa a solicitud"}
                    </small>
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
            {!list.length && (
              <p>
                No encontramos resultados en esta categoría.{" "}
                <button className="browse" onClick={() => browse("Todos")}>
                  Ver todos los modelos
                </button>
              </p>
            )}
            {limit < list.length && (
              <button
                className="outline-btn more"
                onClick={() => show(limit + 12)}
              >
                Ver más vehículos · {limit} de {list.length}
              </button>
            )}
          </>
        )}
        <p className="summary">
          Tarifas diarias referenciales en soles. Algunas son promocionales o
          estimadas por segmento. Consulta la fuente en cada ficha. La
          cobertura, el precio y la disponibilidad se confirman para cada zona.
        </p>
        <div className="zones">
          <div>
            <h3>¿Dónde necesitas el auto?</h3>
            <p>
              Elige una zona para solicitar el servicio. El traslado se cotiza
              aparte.
            </p>
          </div>
          {["Departamentos del Perú", "Lima Metropolitana"].map((title, i) => (
            <label key={title}>
              {title}
              <select
                value={
                  (i ? districts.includes(place) : !districts.includes(place))
                    ? place
                    : ""
                }
                onChange={(e) => setPlace(e.target.value)}
              >
                <option value="" disabled>
                  {i ? "Selecciona un distrito" : "Selecciona una región"}
                </option>
                {(i
                  ? districts
                  : [
                      ...departments.map((x) =>
                        x === "Lima" ? "Lima (provincias)" : x,
                      ),
                      "Callao",
                      "Aeropuerto Jorge Chávez",
                    ]
                ).map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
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
