export const categories = [
  "Todos",
  "SUV",
  "Sedán",
  "Pick-up",
  "Van",
  "Compacto",
  "Premium",
];
export const groups = [
  ["SUV", "Viajes en familia y rutas largas"],
  ["Sedán", "Ciudad y traslados de trabajo"],
  ["Pick-up", "Carga y caminos exigentes"],
  ["Van", "Grupos y equipaje adicional"],
];
export type Car = {
  id: number;
  name: string;
  brand: string;
  category: string;
  seats: number;
  bags: number;
  fuel: string;
  transmission: string;
  description: string;
  rate: number;
  photo: string;
  reference: string;
  source: string;
  estimate: boolean;
};
const sources: Record<string, [string, string]> = {
  k: ["KINTO Share", "https://www.kinto-mobility.com.pe/kinto-share/modelos"],
  r: ["Rentar Cars Lima", "https://rentarcarslima.com/tienda/"],
  d: ["3D Rental Car", "https://www.3drentalcarlat.com/reservas"],
  v: ["3D Rental Car", "https://www.3drentalcarlat.com/vehiculos"],
  p: ["Pacificar", "https://www.pacificarperu.com/vehiculos/"],
  c: [
    "CMG Car Rental",
    "https://www.cmgrenta.com/alquiler-de-camionetas-en-lima/",
  ],
  a: ["Prestige · promoción", "https://ofertas.prestigeperurentacar.com/"],
  g: [
    "Prestige · promoción",
    "https://alquiler.prestigeperurentacar.com/producto/glory-500-mecanica/",
  ],
  m: ["Pemisa", "https://pemisa.pe/flota/"],
  h: ["Rento", "https://rento.pe/vehicles/3492"],
  e: ["Rento", "https://rento.pe/vehicles/3022"],
  gr: ["Green Route", "https://greenrouterentacar.com/"],
  bu: ["Budget · modelo o similar", "https://www.budgetperu.com/vehiculos"],
  mg: ["Rento", "https://rento.pe/vehicles/1950"],
  gl: ["Rento", "https://rento.pe/vehicles/246"],
  re: ["Rento", "https://rento.pe/vehicles/667"],
  lo: ["CMG Car Rental", "https://www.cmgrenta.com/alquiler-de-autos-en-lima/"],
  cu: ["Rent Car Cusco", "https://rentcarcusco.com/flota/"],
  nr: ["Norte Perú · promoción", "https://norteperurentacar.com/vehiculos"],
  j: ["Rento", "https://rento.pe/vehicles/3523"],
};
// Precio diario en soles, fuente y versión de referencia. Las ofertas no equivalen a stock disponible.
const prices: Record<string, [number, string, string]> = {
  Y: [160, "r", "Yaris Sedán"],
  C: [315, "k", "Corolla Cross"],
  R: [230, "r", "Rush Full D-Lux"],
  V: [400, "k", "RAV4 híbrida"],
  Z: [205, "k", "Raize"],
  Co: [250, "d", "Corolla GR Sport"],
  F: [550, "k", "Fortuner"],
  So: [120, "v", "Soluto"],
  Ri: [140, "v", "Rio Sedán Sport"],
  Se: [230, "d", "Seltos Sport Deluxe"],
  Son: [200, "d", "Sonet Sport"],
  Sp: [280, "d", "Sportage Sport"],
  K: [194.45, "p", "K3"],
  Ac: [140, "v", "Accent Style"],
  Gi: [130, "h", "Grand i10 2024, carrocería por confirmar"],
  Cr: [240, "d", "Creta Sport"],
  Tu: [280, "c", "Tucson automática · mínimo de la agencia 2 días"],
  El: [240, "d", "Elantra N Line"],
  Sf: [320, "d", "Santa Fe Sport Plus"],
  X: [164, "a", "X70 mecánica"],
  Ca: [250, "d", "Captiva XL"],
  N: [159.63, "p", "Versa"],
  Ns: [140, "r", "Sentra 2015 mecánico"],
  Q: [300, "d", "Qashqai Sense"],
  Te: [129, "a", "Territory"],
  T7: [256.84, "p", "Tiggo 7 Pro"],
  M3: [89, "a", "Mazda 3 Sedán mecánico"],
  M5: [300, "d", "CX-5 Sport"],
  As: [190, "d", "ASX Sport"],
  G: [99, "g", "Glory 500 mecánica"],
  Tc: [220, "d", "T-Cross Comfortline"],
  Ta: [280, "d", "Taos Comfortline"],
  Vi: [140, "v", "Virtus Sport"],
  Je: [200, "d", "Jetta Trendline"],
  Ko: [220, "d", "Koleos Privilege"],
  Pe: [380, "d", "3008 GT Line"],
  Hi: [350, "k", "Hilux 4×4"],
  Av: [200, "r", "Avanza"],
  L2: [193, "m", "L200 4×4"],
  Ka: [179, "a", "Carnival automática"],
  Honda: [280, "d", "CR-V AWD Touring"],
  Cool: [182, "e", "Coolray 2024"],
  J4: [220, "j", "J4 1.5 2025"],
  pKicks: [200, "d", "Kicks"],
  pGX3Pro: [150, "cu", "GX3 Pro"],
  pOkavango: [255.53, "bu", "Okavango"],
  pJimny: [109, "nr", "Jimny"],
  pTiggo4Pro: [180.13, "bu", "Tiggo 4 Pro"],
  pCX30: [300, "d", "CX-30"],
  pCX3: [195, "d", "CX-3"],
  pOutlander: [310, "d", "Outlander"],
  pJS8: [250, "c", "JS8 · mínimo de la agencia 2 días"],
  pGlory560: [200, "gr", "Glory 560"],
  pZX: [190, "mg", "ZX"],
  pGlory580: [323, "gl", "Glory 580"],
  pWRV: [160, "d", "WR-V"],
  pTiguan: [330, "d", "Tiguan"],
  pCivic: [250, "d", "Civic"],
  pXVCrosstrek: [300, "d", "XV / Crosstrek"],
  pDuster: [277, "re", "Duster"],
  p5008: [380, "d", "5008"],
  pLogan: [150, "lo", "Logan · mínimo de la agencia 2 días"],
  pEclipseCross: [260, "c", "Eclipse Cross · mínimo de la agencia 2 días"],
  pMonteroSport: [380, "d", "Montero Sport"],
  Camaro: [700, "d", "Camaro SS"],
  Audi: [280, "gr", "Audi A6"],
};
const segments: Record<string, [string, number, number, string, string]> = {
  D: [
    "Sedán",
    5,
    2,
    "Ri",
    "Alternativa urbana para traslados cortos y equipaje ligero.",
  ],
  E: ["Sedán", 5, 3, "K", "Para viajes de trabajo o recorridos con maletas."],
  U: [
    "SUV",
    5,
    2,
    "Z",
    "Formato compacto para ciudad y escapadas de fin de semana.",
  ],
  S: ["SUV", 5, 3, "Cr", "Espacio para cinco en viajes de ciudad y carretera."],
  L: [
    "SUV",
    7,
    3,
    "Ca",
    "SUV familiar de tres filas. Con todas las plazas ocupadas, confirma el espacio para equipaje.",
  ],
  J: [
    "SUV",
    4,
    1,
    "Q",
    "Formato corto para viajar con poco equipaje. Consulta las rutas autorizadas.",
  ],
  H: ["Compacto", 5, 2, "Gi", "Carrocería compacta para recorridos urbanos."],
  P: [
    "Pick-up",
    5,
    4,
    "Hi",
    "Cabina doble con espacio de carga independiente.",
  ],
  A: ["Van", 7, 2, "Av", "Minivan para grupos pequeños y equipaje ligero."],
  B: ["Van", 8, 4, "Ka", "Para traslados familiares y de grupos con equipaje."],
};
const rows: [string, string, string, string, string][] = [
  ["Toyota", "Yaris", "D", "Y", "22_7"],
  ["Toyota", "Corolla Cross", "S", "C", "22_13"],
  ["Toyota", "Rush", "L", "R", "22_10"],
  ["Toyota", "RAV4", "S", "V", "22_15"],
  ["Toyota", "Raize", "U", "Z", "22_9"],
  ["Toyota", "Corolla", "E", "Co", "0_6"],
  ["Toyota", "Fortuner", "L", "F", "22_17"],
  ["Kia", "Soluto", "D", "So", "1_13"],
  ["Kia", "Rio Sedán", "D", "Ri", ""],
  ["Kia", "Seltos", "S", "Se", "1_4"],
  ["Kia", "Sonet", "U", "Son", "1_12"],
  ["Kia", "Sportage", "S", "Sp", "1_5"],
  ["Kia", "K3", "E", "K", "1_8"],
  ["Hyundai", "Accent", "D", "Ac", ""],
  ["Hyundai", "Grand i10 Sedán", "D", "Gi", ""],
  ["Hyundai", "Creta", "S", "Cr", ""],
  ["Hyundai", "Tucson", "S", "Tu", ""],
  ["Hyundai", "Elantra", "E", "El", ""],
  ["Hyundai", "Santa Fe", "L", "Sf", ""],
  ["Changan", "Alsvin", "D", "", "3_10"],
  ["Changan", "CS35 Plus", "U", "", "3_8"],
  ["Changan", "CS55 Plus", "S", "", "3_7"],
  ["Changan", "CS15", "U", "", "3_9"],
  ["Jetour", "X70", "L", "X", ""],
  ["Jetour", "X70 Plus", "L", "Xp", ""],
  ["Jetour", "X90 Plus", "L", "", ""],
  ["Jetour", "Dashing", "S", "", ""],
  ["Chevrolet", "Groove", "U", "", "5_15"],
  ["Chevrolet", "Sail", "D", "", "5_18"],
  ["Chevrolet", "Tracker", "S", "", "5_14"],
  ["Chevrolet", "Captiva", "L", "Ca", "5_13"],
  ["Chevrolet", "Onix Sedán", "D", "", ""],
  ["Nissan", "Versa", "D", "N", "6_8"],
  ["Nissan", "Sentra", "E", "Ns", "57_8"],
  ["Nissan", "Kicks", "U", "pKicks", "6_2"],
  ["Nissan", "Qashqai", "S", "Q", ""],
  ["Ford", "Territory", "S", "Te", ""],
  ["Ford", "Escape", "S", "", ""],
  ["Ford", "EcoSport", "U", "", ""],
  ["Geely", "GX3 Pro", "U", "pGX3Pro", ""],
  ["Geely", "Coolray", "S", "Cool", ""],
  ["Geely", "Starray", "S", "", ""],
  ["Geely", "Okavango", "L", "pOkavango", ""],
  ["Chery", "Tiggo 2 Pro", "U", "", "9_8"],
  ["Chery", "Tiggo 4 Pro", "U", "pTiggo4Pro", "9_10"],
  ["Chery", "Tiggo 7 Pro", "S", "T7", "9_12"],
  ["Chery", "Tiggo 8 Pro", "L", "", "9_13"],
  ["Suzuki", "Dzire", "D", "", "10_4"],
  ["Suzuki", "Baleno", "H", "", "10_10"],
  ["Suzuki", "Jimny", "J", "pJimny", "10_6"],
  ["Suzuki", "Fronx", "U", "", "10_9"],
  ["Suzuki", "Grand Vitara", "S", "", ""],
  ["Mazda", "3 Sedán", "E", "M3", "11_11"],
  ["Mazda", "CX-3", "U", "pCX3", "11_7"],
  ["Mazda", "CX-30", "S", "pCX30", "11_6"],
  ["Mazda", "CX-5", "S", "M5", "11_5"],
  ["JAC", "JS2", "U", "", ""],
  ["JAC", "JS3", "U", "", ""],
  ["JAC", "JS4", "S", "", ""],
  ["JAC", "JS6", "S", "", ""],
  ["JAC", "JS8", "L", "pJS8", ""],
  ["JAC", "J4", "D", "J4", ""],
  ["Mitsubishi", "ASX", "U", "As", ""],
  ["Mitsubishi", "Outlander", "L", "pOutlander", "13_7"],
  ["Mitsubishi", "Montero Sport", "L", "pMonteroSport", "13_4"],
  ["Mitsubishi", "Eclipse Cross", "S", "pEclipseCross", ""],
  ["Haval", "Jolion", "S", "", "24_7"],
  ["Haval", "H6", "S", "", "24_9"],
  ["Haval", "Dargo", "S", "", ""],
  ["Haval", "M6 Plus", "S", "", ""],
  ["MG", "ZS", "U", "", "44_17"],
  ["MG", "ZX", "U", "pZX", ""],
  ["MG", "HS", "S", "", "44_19"],
  ["MG", "RX5", "S", "", ""],
  ["MG", "MG5", "D", "", "44_15"],
  ["MG", "GT", "E", "", ""],
  ["DFSK", "Glory 500", "U", "G", "45_5"],
  ["DFSK", "Glory 560", "L", "pGlory560", ""],
  ["DFSK", "Glory 580", "L", "pGlory580", ""],
  ["DFSK", "Glory IX5", "S", "", ""],
  ["Volkswagen", "T-Cross", "U", "Tc", ""],
  ["Volkswagen", "Nivus", "U", "", ""],
  ["Volkswagen", "Taos", "S", "Ta", ""],
  ["Volkswagen", "Tiguan", "S", "pTiguan", ""],
  ["Volkswagen", "Virtus", "D", "Vi", ""],
  ["Volkswagen", "Jetta", "E", "Je", ""],
  ["Honda", "HR-V", "U", "", ""],
  ["Honda", "WR-V", "U", "pWRV", ""],
  ["Honda", "Civic", "E", "pCivic", ""],
  ["Honda", "City", "D", "", ""],
  ["Subaru", "XV / Crosstrek", "S", "pXVCrosstrek", "19_3"],
  ["Subaru", "Forester", "S", "", "19_7"],
  ["Subaru", "Outback", "S", "", "19_6"],
  ["Renault", "Duster", "U", "pDuster", "50_5"],
  ["Renault", "Stepway", "H", "", ""],
  ["Renault", "Koleos", "S", "Ko", "50_9"],
  ["Renault", "Logan", "D", "pLogan", "50_3"],
  ["Peugeot", "2008", "U", "", ""],
  ["Peugeot", "3008", "S", "Pe", ""],
  ["Peugeot", "5008", "L", "p5008", ""],
  ["Toyota", "Hilux", "P", "Hi", "22_20"],
  ["Toyota", "Avanza", "A", "Av", "0_5"],
  ["Mitsubishi", "L200", "P", "L2", "13_5"],
  ["Kia", "Carnival", "B", "Ka", "1_11"],
];
const originals = [
  {
    id: 8,
    name: "Porsche Panamera",
    category: "Premium",
    seats: 4,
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
    bags: 4,
    description: "Una SUV con maletera amplia y espacio para la familia.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
  {
    id: 13,
    name: "BMW Serie 4",
    category: "Premium",
    seats: 4,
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
    bags: 3,
    description:
      "Berlina eléctrica de marcha silenciosa. Planifica tus paradas de carga antes de salir.",
    transmission: "Automático",
    fuel: "Eléctrico",
  },
  {
    id: 10,
    name: "Audi A6",
    category: "Sedán",
    seats: 5,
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
    bags: 1,
    description:
      "Deportivo biplaza de perfil bajo, pensado para ocasiones especiales.",
    transmission: "Automático",
    fuel: "Gasolina",
  },
];
function pricing(key: string, similar: string) {
  const entry = prices[key] || prices[similar];
  if (!entry)
    return {
      rate: 0,
      reference: "Precio bajo consulta",
      source: "",
      estimate: false,
    };
  const [rate, ref, label] = entry;
  const [vendor, source] = sources[ref];
  return {
    rate,
    source,
    estimate: !prices[key],
    reference:
      (prices[key] ? "Referencia: " : "Estimación según ") +
      label +
      " · " +
      vendor,
  };
}
export const fleet: Car[] = [
  ...originals.map((car) => ({
    ...car,
    brand: car.name.split(" ")[0],
    photo: "",
    ...pricing(
      car.id === 3
        ? "Honda"
        : car.id === 9
          ? "Camaro"
          : car.id === 10
            ? "Audi"
            : "",
      "" + (car.id === 14 ? "Hi" : car.id === 2 ? "F" : ""),
    ),
  })),
  ...rows.map(([brand, model, kind, key, photo], index) => {
    const [category, seats, bags, similar, description] = segments[kind];
    return {
      id: 100 + index,
      name: brand + " " + model,
      brand,
      photo,
      category,
      seats,
      bags,
      description,
      transmission: ["M3", "X", "Ns", "G", "L2", "pGlory580"].includes(key)
        ? "Manual"
        : "Automático",
      fuel:
        kind === "P" || key === "F"
          ? "Diésel"
          : key === "V"
            ? "Híbrido"
            : "Gasolina",
      ...pricing(
        key,
        kind === "L" && model === "Montero Sport" ? "F" : similar,
      ),
    };
  }),
];
export const questions = [
  [
    "¿Cómo se confirma el alquiler?",
    "Elige un auto, revisa tus datos y comparte la solicitud por WhatsApp. La agencia debe confirmar disponibilidad, precio y condiciones por escrito antes de la entrega.",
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

// En empates, primero la tarifa del modelo y luego las estimadas.
export function featuredCar(category: string) {
  const car = fleet
    .filter((c) => c.category === category && c.rate > 0)
    .sort(
      (a, b) => b.rate - a.rate || Number(a.estimate) - Number(b.estimate),
    )[0];
  if (!car) throw new Error("Falta una tarifa para " + category);
  return car;
}
