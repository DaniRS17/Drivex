import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";

export const metadata = {
  title: "DriveX | Alquiler de autos en Lima",
  description:
    "Explora la flota de DriveX, compara precios en soles y cotiza tu alquiler en Lima por WhatsApp.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE">
      <body>{children}</body>
    </html>
  );
}
