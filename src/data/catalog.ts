export const pickupPoints = [
  "Miraflores",
  "Aeropuerto Jorge Chávez",
  "San Isidro",
  "Barranco",
];
export const deliveryOption = "Delivery a mi dirección";
export const places = [...pickupPoints, deliveryOption];
export const categories = [
  "Todos",
  "Premium",
  "SUV",
  "Pick-up",
  "Compacto",
  "Sedán",
];
export const fleet = [
  {
    id: 8,
    name: "Porsche Panamera",
    category: "Premium",
    seats: 4,
    rate: 890,
    bags: 3,
    description:
      "Un gran turismo para recorrer la costa con comodidad y espacio para cuatro.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 2,
    name: "Ford Expedition",
    category: "SUV",
    seats: 7,
    rate: 370,
    bags: 5,
    description:
      "Tres filas de asientos para viajes en grupo y escapadas familiares.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 9,
    name: "Chevrolet Camaro",
    category: "Premium",
    seats: 4,
    rate: 580,
    bags: 2,
    description:
      "Coupé deportivo con asientos delanteros bajos y espacio trasero compacto.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 3,
    name: "Honda CR-V",
    category: "SUV",
    seats: 5,
    rate: 265,
    bags: 4,
    description: "Una SUV con maletera amplia y espacio para la familia.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 4,
    name: "Volkswagen Polo",
    category: "Compacto",
    seats: 5,
    rate: 135,
    bags: 2,
    description:
      "Tamaño práctico para estacionar y moverte por las calles de Lima.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 13,
    name: "BMW Serie 4",
    category: "Premium",
    seats: 4,
    rate: 490,
    bags: 2,
    description:
      "Un coupé de dos puertas para disfrutar de la carretera en pareja.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 14,
    name: "Toyota Tacoma",
    category: "Pick-up",
    seats: 5,
    rate: 350,
    bags: 5,
    description:
      "Cabina doble y tolva para llevar equipo o equipaje voluminoso.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 12,
    name: "Tesla Model S",
    category: "Premium",
    seats: 5,
    rate: 650,
    bags: 3,
    description:
      "Berlina eléctrica de marcha silenciosa. Planifica tus paradas de carga antes de salir.",
    transmission: "Automático",
    fuel: "Eléctrico",
  },
  {
    id: 1,
    name: "Fiat 500",
    category: "Compacto",
    seats: 4,
    rate: 150,
    bags: 1,
    description:
      "Un auto urbano de dimensiones reducidas para trayectos cortos con poco equipaje.",
    transmission: "Manual",
    fuel: "Gasolina",
  },
  {
    id: 10,
    name: "Audi A6",
    category: "Sedán",
    seats: 5,
    rate: 420,
    bags: 3,
    description:
      "Un sedán ejecutivo para traslados de negocios o viajes entre ciudades.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 7,
    name: "Ford Mustang",
    category: "Premium",
    seats: 4,
    rate: 610,
    bags: 2,
    description:
      "Coupé de perfil deportivo para una ruta panorámica o un evento especial.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 15,
    name: "Lamborghini Huracán",
    category: "Premium",
    seats: 2,
    rate: 1950,
    bags: 1,
    description:
      "Deportivo biplaza de perfil bajo, pensado para ocasiones especiales.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
];
export type Car = (typeof fleet)[number];
export const questions = [
  [
    "¿Cómo se confirma el alquiler?",
    "Elige un auto y revisa tus datos y comparte la solicitud por WhatsApp. La agencia debe confirmar disponibilidad, precio y condiciones por escrito antes de la entrega.",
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
