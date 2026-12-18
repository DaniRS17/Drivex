"use client";
import { useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import { addDays, today, formatDate } from "@/lib/quote";

export type Range = { start: string; end: string };
type Props = { range: Range; onChange: (value: Range) => void };

export function Dates({ range, onChange }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [field, setField] = useState<keyof Range>("start");
  const [month, setMonth] = useState("");
  const [start, setStart] = useState("");
  const min = field === "start" ? today() : start ? addDays(start, 1) : today();
  function open(which: keyof Range) {
    setField(which);
    setStart(range.start);
    setMonth(range[which].slice(0, 7) + "-01");
    dlg.current?.showModal();
  }
  function choose(value: string) {
    if (field === "start") {
      setStart(value);
      setField("end");
      setMonth(addDays(value, 1).slice(0, 7) + "-01");
    } else {
      onChange({ start, end: value });
      dlg.current?.close();
    }
  }
  const first = month ? new Date(month) : null;
  function move(n: number) {
    if (!first) return;
    const d = new Date(first);
    d.setUTCMonth(d.getUTCMonth() + n);
    setMonth(d.toISOString().slice(0, 10));
  }
  const title = first?.toLocaleString("es-PE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <>
      {(["start", "end"] as const).map((key) => (
        <button
          key={key}
          type="button"
          disabled={!range.start}
          className="date-trigger"
          onClick={() => open(key)}
        >
          <span>
            <CalendarDays />
            {key === "start" ? "Recojo" : "Devolución"}
          </span>
          {range[key] ? formatDate(range[key]) : "Elegir fecha"}
        </button>
      ))}
      <dialog
        aria-label="Calendario de alquiler"
        className="calendar"
        ref={dlg}
        data-lenis-prevent
      >
        <div className="flex justify-between items-center">
          <b aria-live="polite">
            {field === "start" ? "Fecha de recojo" : "Fecha de devolución"}
          </b>
          <button
            type="button"
            onClick={() => dlg.current?.close()}
            aria-label="Cancelar fechas"
          >
            <X />
          </button>
        </div>
        <p>
          {field === "end"
            ? "Recojo el " + formatDate(start)
            : "Selecciona el primer día del alquiler."}
        </p>
        {first && (
          <>
            <div className="month">
              <button
                type="button"
                disabled={month.slice(0, 7) <= min.slice(0, 7)}
                onClick={() => move(-1)}
                aria-label="Mes anterior"
              >
                <ChevronLeft />
              </button>
              <strong aria-live="polite">{title}</strong>
              <button
                type="button"
                aria-label="Mes siguiente"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </button>
            </div>
            <div className="days">
              {["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"].map((t) => (
                <small key={t}>{t}</small>
              ))}
              {Array.from({ length: (first.getUTCDay() + 6) % 7 }, (_, i) => (
                <i key={i} />
              ))}
              {Array.from({ length: 31 }, (_, i) => {
                const iso = addDays(month, i);
                if (iso.slice(0, 7) !== month.slice(0, 7)) return null;
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={iso < min}
                    aria-label={formatDate(iso)}
                    aria-pressed={
                      iso === start || (iso === range.end && range.end > start)
                    }
                    className={iso > start && iso < range.end ? "within" : ""}
                    onClick={() => choose(iso)}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
