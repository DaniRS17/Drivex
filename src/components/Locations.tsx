export const departments =
  "Amazonas|Áncash|Apurímac|Arequipa|Ayacucho|Cajamarca|Cusco|Huancavelica|Huánuco|Ica|Junín|La Libertad|Lambayeque|Lima|Loreto|Madre de Dios|Moquegua|Pasco|Piura|Puno|San Martín|Tacna|Tumbes|Ucayali".split(
    "|",
  );
export const districts =
  "Ancón|Ate|Barranco|Breña|Carabayllo|Chaclacayo|Chorrillos|Cieneguilla|Comas|El Agustino|Independencia|Jesús María|La Molina|La Victoria|Lima (Cercado)|Lince|Los Olivos|Lurigancho-Chosica|Lurín|Magdalena del Mar|Miraflores|Pachacámac|Pucusana|Pueblo Libre|Puente Piedra|Punta Hermosa|Punta Negra|Rímac|San Bartolo|San Borja|San Isidro|San Juan de Lurigancho|San Juan de Miraflores|San Luis|San Martín de Porres|San Miguel|Santa Anita|Santa María del Mar|Santa Rosa|Santiago de Surco|Surquillo|Villa El Salvador|Villa María del Triunfo".split(
    "|",
  );
export const places = ["Miraflores", "Aeropuerto Jorge Chávez", "Callao"];
export function Locations() {
  return (
    <>
      <optgroup label="Lima Metropolitana · Distritos">
        {districts.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </optgroup>
      <optgroup label="Departamentos del Perú">
        {departments.map((d) => (
          <option key={d} value={d === "Lima" ? "Lima (provincias)" : d}>
            {d === "Lima" ? "Lima (provincias)" : d}
          </option>
        ))}
      </optgroup>
      <optgroup label="Provincia Constitucional del Callao">
        <option>Callao</option>
        <option>Aeropuerto Jorge Chávez</option>
      </optgroup>
    </>
  );
}
