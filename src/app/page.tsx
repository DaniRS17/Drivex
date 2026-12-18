import { ArrowUpRight, Plus } from "lucide-react";
import { Brand, Hero } from "@/components/Hero";
import { Catalog } from "@/components/Catalog";
import { questions } from "@/data/catalog";
import { whatsapp } from "@/lib/quote";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Catalog />
        <div id="experiencia">
          <section className="wrap reveal">
            <div className="eyebrow">Experiencia DriveX</div>
            <h2>De la elección al volante.</h2>
            <div className="steps grid md:grid-cols-3 gap-9">
              <div>
                <b>01</b>
                <h3>Elige tu auto</h3>
                <p>Compara modelos y tarifas para tus fechas de viaje.</p>
              </div>
              <div>
                <b>02</b>
                <h3>Confirma los detalles</h3>
                <p>
                  Consulta por WhatsApp la disponibilidad, el seguro y la
                  garantía.
                </p>
              </div>
              <div>
                <b>03</b>
                <h3>Recibe las llaves</h3>
                <p>Coordina la hora y el punto de encuentro en Lima.</p>
              </div>
            </div>
          </section>
        </div>
        <section
          id="preguntas"
          className="wrap reveal grid lg:grid-cols-2 gap-10"
        >
          <div>
            <div className="eyebrow">Antes de viajar</div>
            <h2>Preguntas frecuentes</h2>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="contact wrap reveal" id="contacto">
          <div className="eyebrow">Contacto</div>
          <h2>¿Tienes una ruta en mente?</h2>
          <a
            className="gold"
            target="_blank"
            rel="noopener noreferrer"
            href={whatsapp(
              "Hola, DriveX. Quisiera consultar sus tarifas y promociones para alquilar un auto en Lima.",
            )}
          >
            Consultar promociones <ArrowUpRight size={19} />
          </a>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-5">
        <Brand />
        <span>Lima, Perú · Rent a Car</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}
