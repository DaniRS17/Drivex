import images from "@/data/photos.json";
import studio from "@/data/studio.json";
import type { Car } from "@/data/catalog";

export function VehicleImage({ car }: { car: Car }) {
  const index = studio.indexOf(car.id);
  const tile = index >= 0 ? index : images.indexOf(car.photo || "");
  const rows = Math.ceil((index >= 0 ? studio : images).length / 7);
  const sheet = index >= 0 ? "studio" : "flota";
  if (tile < 0) return <div className="car-studio">{car.name}</div>;
  return (
    <div className="car-studio" role="img" aria-label={car.name}>
      <div
        style={{
          backgroundImage: "url(/autos/" + sheet + ".webp)",
          backgroundSize: "700% " + rows * 100 + "%",
          backgroundPosition:
            ((tile % 7) * 100) / 6 +
            "% " +
            (Math.floor(tile / 7) * 100) / Math.max(1, rows - 1) +
            "%",
        }}
      />
    </div>
  );
}
