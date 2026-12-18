import images from "@/data/photos.json";
import type { Car } from "@/data/catalog";
import Image from "next/image";
export function VehicleImage({ car, photo }: { car?: Car; photo?: string }) {
  if (car && car.id < 100)
    return (
      <Image
        fill
        unoptimized
        src={"/autos/" + car.id + ".jpg"}
        alt={car.name}
      />
    );
  const index = images.indexOf(photo || car?.photo || "");
  const tile =
    index >= 0
      ? index
      : images.indexOf(
          car?.category === "Sedán"
            ? "0_6"
            : car?.category === "Compacto"
              ? "10_10"
              : car?.seats === 7
                ? "22_10"
                : "22_9",
        );
  const rows = Math.ceil(images.length / 7);
  return (
    <div
      className="car-studio"
      role="img"
      aria-label={
        index < 0
          ? "Imagen de categoría " + car?.category
          : car?.name || "Vehículo de referencia"
      }
    >
      <div
        style={{
          backgroundImage: "url(/autos/flota.webp)",
          backgroundSize: "700% " + rows * 100 + "%",
          backgroundPosition:
            ((tile % 7) * 100) / 6 +
            "% " +
            (Math.floor(tile / 7) * 100) / (rows - 1) +
            "%",
        }}
      />
      {index < 0 && <small>Imagen de categoría</small>}
    </div>
  );
}
