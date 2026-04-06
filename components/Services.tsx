import { AnimateOnScroll } from "./AnimateOnScroll";

const featuredServices = [
  {
    id: "banos",
    number: "01",
    title: "Remodelación de Baños",
    desc: "Renovamos tu baño completo: cerámica para baños, grifería, vanitorio, ducha o tina. Baños pequeños, baños sencillos y baños principales. Pisos, revestimientos y terminaciones impecables que transforman tu espacio. Resultados visibles en nuestros proyectos antes y después.",
  },
  {
    id: "cocinas",
    number: "02",
    title: "Remodelación de Cocinas",
    desc: "Diseño y ejecución de cocinas modernas, funcionales y a medida. Muebles de cocina, cubiertas de granito o cuarzo, salpicadero, iluminación LED y conexiones de gas y agua. Cocinas pequeñas, americanas o integrales adaptadas a tu espacio.",
  },
  {
    id: "ampliaciones",
    number: "03",
    title: "Ampliación de Casas",
    desc: "Ampliaciones de segundo piso, laterales y hacia atrás. Casa pareada, casa mediterránea y casa de un piso. Estructura en metalcon, madera o albañilería. Gestionamos permisos municipales y regularización de ampliaciones ante la Dirección de Obras.",
  },
  {
    id: "casas",
    number: "04",
    title: "Remodelación de Casas",
    desc: "Remodelaciones integrales y parciales de casas en Santiago. Remodelación de interiores, exteriores y fachadas. Redistribución de espacios, casas antiguas y casas viejas. Modernizamos cada rincón con terminaciones de primera.",
  },
];

const moreServices = [
  {
    id: "departamentos",
    number: "05",
    title: "Remodelación de Departamentos",
    desc: "Departamentos pequeños, antiguos o recién adquiridos. Materiales livianos, control de ruido y coordinación con administración del edificio.",
  },
  {
    id: "pintura",
    number: "06",
    title: "Pintura de Casas",
    desc: "Pintura interior y pintura exterior profesional. Empaste, lijado y aplicación. Casas, departamentos, oficinas y locales comerciales.",
  },
  {
    id: "electricidad",
    number: "07",
    title: "Instalaciones Eléctricas",
    desc: "Instalaciones eléctricas completas, tableros, luminarias, enchufes y certificación SEC. Ampliación de carga y emergencias.",
  },
  {
    id: "gasfiteria",
    number: "08",
    title: "Gasfitería y Sanitarios",
    desc: "Instalación y reparación de cañerías, artefactos sanitarios, calefont, llaves de agua y gas. Detección de fugas y destapes.",
  },
  {
    id: "tabiqueria",
    number: "09",
    title: "Tabiquería y Cielos",
    desc: "Tabiquería metalcon, volcanita y cielo falso. División de espacios, aislación térmica y acústica. Pisos flotantes y terminaciones interiores.",
  },
  {
    id: "integral",
    number: "10",
    title: "Remodelación Integral",
    desc: "Proyecto completo: albañilería, electricidad, gasfitería, pintura, pisos y terminaciones. Un solo presupuesto, un solo responsable.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="section">
      <div className="container">
        <AnimateOnScroll>
          <div className="services__header">
            <span className="label">Servicios</span>
            <h2 className="services__title">
              Nuestros servicios de remodelación
            </h2>
            <p className="services__subtitle">
              Cada remodelación es un proyecto único. Trabajamos en Santiago y
              todas sus comunas: Providencia, Las Condes, Ñuñoa, La Florida,
              Maipú, Vitacura, Santiago Centro, Peñalolén, La Reina, Lo
              Barnechea y más. También remodelamos oficinas y locales
              comerciales.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="services-featured">
          {featuredServices.map((s, i) => (
            <AnimateOnScroll key={s.id} delay={i * 100}>
              <div className={`featured-card featured-card--${s.id}`}>
                <div className="featured-card__image" aria-hidden="true" />
                <div className="featured-card__content">
                  <span className="featured-card__number">{s.number}</span>
                  <h3 className="featured-card__title">{s.title}</h3>
                  <p className="featured-card__desc">{s.desc}</p>
                  <a href="#contacto" className="featured-card__link">
                    Cotizar este servicio &rarr;
                  </a>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll>
          <div className="services-more">
            <p className="services-more__title">Más servicios</p>
            <div className="services-compact">
              {moreServices.map((s, i) => (
                <AnimateOnScroll key={s.id} delay={i * 80}>
                  <div className="compact-card">
                    <span className="compact-card__number">{s.number}</span>
                    <h3 className="compact-card__title">{s.title}</h3>
                    <p className="compact-card__desc">{s.desc}</p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
