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
import { fleet as catalog, groups, featuredCar } from "../src/data/catalog.ts";
test("Flota y cobertura de tarifas", () => {
  assert.equal(catalog.length, 114);
  assert.equal(new Set(catalog.map((c) => c.name)).size, 114);
  assert.equal(
    catalog.some((c) => ["Volkswagen Polo", "Fiat 500"].includes(c.name)),
    false,
  );
  assert.ok(
    catalog.every((c) => c.rate === 0 || c.source.startsWith("https://")),
  );
  assert.equal(groups.length, 4);
  assert.ok(
    groups.every(([type]) =>
      catalog.some((c) => c.category === type && c.rate > 0),
    ),
  );
  for (const order of ["Menor precio", "Mayor precio"])
    assert.equal(orderFleet(catalog, "Todos", order).at(-1).rate, 0);
});

import studio from "../src/data/studio.json" with { type: "json" };
import images from "../src/data/photos.json" with { type: "json" };
test("Cada modelo tiene una imagen propia", () => {
  const tiles = catalog.map((c) => {
    if (studio.includes(c.id)) return "studio/" + studio.indexOf(c.id);
    assert.ok(images.includes(c.photo), c.name);
    return "flota/" + c.photo;
  });
  assert.equal(new Set(tiles).size, catalog.length);
});
test("Destacados por tarifa máxima diaria", () => {
  for (const [category] of groups) {
    const car = featuredCar(category);
    assert.equal(
      car.rate,
      Math.max(
        ...catalog.filter((c) => c.category === category).map((c) => c.rate),
      ),
    );
  }
  assert.deepEqual(
    groups.map(([category]) => featuredCar(category).name),
    ["Toyota Fortuner", "Audi A6", "Toyota Hilux", "Toyota Avanza"],
  );
});

import { paymentStatus, cardBrand } from "../src/lib/payment.ts";
test("Marca de la tarjeta a partir del prefijo", () => {
  for (const [bin, brand] of Object.entries({
    400917: "Visa",
    503175: "Mastercard",
    521234: "Mastercard",
    222100: "Mastercard",
    371180: "American Express",
    360000: "Diners Club",
    9: "",
  }))
    assert.equal(cardBrand(bin), brand);
});
test("Solo se confirma el pago aprobado en el entorno, importe, moneda y orden esperados", () => {
  const p = {
    status: "approved",
    transaction_amount: 250,
    id: 1,
    currency_id: "PEN",
    external_reference: "a",
    live_mode: true,
  };
  const status = (patch) => paymentStatus({ ...p, ...patch }, 250, "a", true);
  assert.equal(status({}), "approved");
  assert.equal(status({ status: "rejected" }), "rejected");
  for (const patch of [
    { status: "in_process" },
    { status: "pending" },
    { transaction_amount: 10 },
    { id: null },
    { currency_id: "USD" },
    { external_reference: "b" },
    { live_mode: false },
  ])
    assert.equal(status(patch), "pending");
});
import { demoCards, groupDemo, demoPrefix } from "../src/lib/payment.ts";
test("La demo admite únicamente secuencias de prueba y permite borrar", () => {
  for (const n of demoCards) {
    for (let i = 0; i <= n.length; i++) {
      const part = n.slice(0, i);
      assert.equal(demoPrefix(groupDemo(part), demoCards), part);
    }
    assert.equal(groupDemo(n, true), groupDemo(n));
  }
  assert.equal(demoPrefix("4999", demoCards), null);
  assert.equal(demoPrefix("11/30", ["1130"]), "1130");
  assert.equal(demoPrefix("999", ["123"]), null);
});
