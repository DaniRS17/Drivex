import test from "node:test";
import assert from "node:assert/strict";
import { addDays, duration, whatsapp } from "../src/lib/quote.ts";
const min = "2026-12-30";
test("Cambio de año y tarifa", () =>
  assert.equal(duration(min, "2027-01-02", min) * 890, 2670));
test("Día bisiesto", () =>
  assert.equal(addDays("2028-02-28", 1), "2028-02-29"));
test("Fechas inválidas", () => {
  for (const end of ["", min, "2026-12-28"])
    assert.equal(duration(min, end, min), 0);
  assert.equal(duration("2026-12-27", min, min), 0);
});
test("Mensaje con acentos", () =>
  assert.equal(
    new URL(whatsapp("Perú & Lima")).searchParams.get("text"),
    "Perú & Lima",
  ));

import { orderFleet } from "../src/lib/quote.ts";
const fleet = [
  { category: "SUV", rate: 360, seats: 7 },
  { category: "SUV", rate: 240, seats: 5 },
  { category: "Premium", rate: 990, seats: 2 },
];
test("Ordena sin modificar recomendaciones", () => {
  assert.deepEqual(
    orderFleet(fleet, "Todos", "Menor precio").map((c) => c.rate),
    [240, 360, 990],
  );
  assert.deepEqual(
    orderFleet(fleet, "Todos", "Mayor precio").map((c) => c.rate),
    [990, 360, 240],
  );
  assert.deepEqual(
    orderFleet(fleet, "Todos", "Recomendados").map((c) => c.rate),
    [360, 240, 990],
  );
});
test("Filtro y orden combinados", () => {
  assert.deepEqual(
    orderFleet(fleet, "SUV", "Menor precio").map((c) => c.rate),
    [240, 360],
  );
  assert.deepEqual(
    orderFleet(fleet, "Todos", "Más asientos").map((c) => c.seats),
    [7, 5, 2],
  );
});
