const items = [
  "Remodelación de Baños",
  "Cocinas Modernas",
  "Ampliación Segundo Piso",
  "Remodelación de Casas",
  "Departamentos",
  "Pintura Interior y Exterior",
  "Instalaciones Eléctricas",
  "Gasfitería",
  "Tabiquería Metalcon",
  "Cielo Falso",
  "Pisos Flotantes",
  "Remodelación Integral",
  "Oficinas",
  "Fachadas",
  "Casa Pareada",
  "Impermeabilización",
];

export function Marquee() {
  const content = items.map((t) => t.toUpperCase()).join("  •  ");

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <span className="marquee__text">{content}  •  </span>
        <span className="marquee__text">{content}  •  </span>
      </div>
    </div>
  );
}
