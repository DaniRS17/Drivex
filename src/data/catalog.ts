export const places = [
  "Miraflores",
  "Aeropuerto Jorge Chávez",
  "San Isidro",
  "Barranco",
  "Hotel en Lima",
  "Domicilio en Lima",
];
export const categories = ["Todos", "Premium", "SUV", "Pick-up", "Compacto"];
export const fleet = [
  {
    id: 8,
    name: "Porsche Panamera",
    category: "Premium",
    seats: 4,
    rate: 890,
    transmission: "Automático",
  },
  {
    id: 2,
    name: "Ford Expedition",
    category: "SUV",
    seats: 7,
    rate: 370,
    transmission: "Automático",
  },
  {
    id: 9,
    name: "Chevrolet Camaro",
    category: "Premium",
    seats: 4,
    rate: 580,
    transmission: "Automático",
  },
  {
    id: 14,
    name: "Toyota Tacoma",
    category: "Pick-up",
    seats: 5,
    rate: 350,
    transmission: "Automático",
  },
  {
    id: 12,
    name: "Tesla Model S",
    category: "Premium",
    seats: 5,
    rate: 650,
    transmission: "Eléctrico",
  },
  {
    id: 1,
    name: "Fiat 500",
    category: "Compacto",
    seats: 4,
    rate: 150,
    transmission: "Manual",
  },
];
export type Car = (typeof fleet)[number];
export const questions = [
  [
    "¿Cómo se confirma el alquiler?",
    "Elige un auto y comparte la cotización por WhatsApp. La agencia debe confirmar disponibilidad, precio y condiciones por escrito antes de la entrega.",
  ],
  [
    "¿Qué incluye el precio estimado?",
    "Se calcula por día de alquiler, con devolución a la misma hora del recojo. Consulta el seguro, los límites de kilometraje, la garantía y el costo de entrega por separado.",
  ],
  [
    "¿Qué documentos debo presentar?",
    "Ten a mano tu licencia vigente y tu documento de identidad. Verifica la edad mínima y las condiciones de pago con la agencia antes de reservar.",
  ],
  [
    "¿Puedo recibir el auto en el aeropuerto?",
    "Selecciona Aeropuerto Jorge Chávez en el cotizador. Añade tu hora de llegada al mensaje para coordinar el punto de encuentro y confirmar el costo.",
  ],
];
