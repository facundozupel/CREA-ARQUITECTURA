import { AnimateOnScroll } from "./AnimateOnScroll";

const faqs = [
  {
    q: "¿Cuánto cuesta remodelar un baño en Chile?",
    a: "El costo de una remodelación de baño en Santiago depende del tamaño, materiales y tipo de intervención. Un baño pequeño sencillo puede partir desde $800.000 CLP con terminaciones estándar. Baños completos con cerámica para baños, grifería y vanitorio nuevos van desde $1.500.000 a $4.000.000 CLP. Visitamos tu propiedad sin costo para darte una cotización exacta.",
  },
  {
    q: "¿Cuánto cuesta remodelar una cocina en Santiago?",
    a: "El precio de una remodelación de cocina depende de los muebles, cubiertas, artefactos y terminaciones. Una cocina pequeña económica parte desde $1.200.000 CLP. Cocinas modernas integrales con cubierta de cuarzo, salpicadero y conexiones nuevas van desde $3.000.000 a $8.000.000 CLP. Incluimos diseño, materiales y mano de obra.",
  },
  {
    q: "¿Cuánto demora una remodelación?",
    a: "Depende del alcance del proyecto. Una remodelación de baño toma entre 5 y 10 días hábiles. Una cocina entre 10 y 15 días. Una remodelación integral de casa puede tomar 4 a 8 semanas. Una ampliación de segundo piso, de 6 a 12 semanas. En la cotización incluimos un cronograma detallado.",
  },
  {
    q: "¿Necesito permisos para una ampliación de casa?",
    a: "Las remodelaciones interiores que no alteran estructura generalmente no requieren permiso. Las ampliaciones de casas — segundo piso, ampliación de casa pareada, ampliaciones laterales — sí requieren permiso de edificación municipal. Nosotros gestionamos los permisos y la regularización de ampliaciones ante la Dirección de Obras de tu comuna.",
  },
  {
    q: "¿Trabajan en todas las comunas de Santiago?",
    a: "Sí. Cubrimos toda la Región Metropolitana: Providencia, Las Condes, Ñuñoa, Santiago Centro, La Florida, Maipú, Vitacura, Peñalolén, La Reina, Macul, San Miguel, Puente Alto, Lo Barnechea y más. La visita de evaluación es gratuita.",
  },
  {
    q: "¿Ofrecen garantía en sus trabajos?",
    a: "Todos nuestros proyectos incluyen garantía escrita. Garantizamos materiales y mano de obra en remodelaciones de baños, cocinas, casas, departamentos, ampliaciones, pintura, instalaciones eléctricas con certificación SEC, gasfitería, tabiquería metalcon, cielo falso y pisos flotantes.",
  },
  {
    q: "¿Remodelan oficinas y locales comerciales?",
    a: "Sí. Realizamos remodelación de oficinas, habilitación y acondicionamiento de locales comerciales en Santiago. Incluimos tabiquería metalcon, cielo falso, pisos flotantes, pintura, instalaciones eléctricas y sanitarias. Trabajamos con horarios flexibles para no interrumpir la operación de tu negocio.",
  },
  {
    q: "¿Cómo es el proceso de cotización?",
    a: "Nos contactas por WhatsApp, teléfono o formulario web. Coordinamos una visita gratuita a tu propiedad donde evaluamos el espacio, tomamos medidas y conversamos tus preferencias. En 48 horas hábiles recibes una cotización detallada con itemizado de materiales, mano de obra, plazos y forma de pago.",
  },
];

export function FAQ() {
  return (
    <section id="preguntas" className="section">
      <div className="container faq__inner">
        <AnimateOnScroll>
          <div className="faq__header">
            <span className="label">FAQ</span>
            <h2 className="faq__title">Preguntas frecuentes</h2>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={100}>
          <div className="faq__list">
            {faqs.map((faq, i) => (
              <details key={i} className="faq__item">
                <summary>{faq.q}</summary>
                <p className="faq__answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
