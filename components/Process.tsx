import { AnimateOnScroll } from "./AnimateOnScroll";

export function Process() {
  return (
    <section id="proceso" className="process">
      <div className="container">
        <AnimateOnScroll>
          <div className="process__header">
            <span className="label" style={{ color: "rgba(255,255,255,0.4)" }}>
              Proceso
            </span>
            <h2 className="process__title">Así trabajamos</h2>
          </div>
        </AnimateOnScroll>

        <div className="process__grid">
          <AnimateOnScroll delay={0}>
            <div className="process__step">
              <span className="process__step-number">01</span>
              <h3 className="process__step-title">Contacto</h3>
              <p className="process__step-desc">
                Nos escribes por WhatsApp, teléfono o formulario. Conversamos
                sobre tu proyecto y lo que necesitas remodelar.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={120}>
            <div className="process__step">
              <span className="process__step-number">02</span>
              <h3 className="process__step-title">Visita y cotización</h3>
              <p className="process__step-desc">
                Visitamos tu propiedad sin costo. Evaluamos el espacio y en 48
                horas recibes cotización detallada.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={240}>
            <div className="process__step">
              <span className="process__step-number">03</span>
              <h3 className="process__step-title">Ejecución</h3>
              <p className="process__step-desc">
                Nuestro equipo ejecuta con plazos claros, materiales de calidad
                y supervisión permanente en cada etapa.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={360}>
            <div className="process__step">
              <span className="process__step-number">04</span>
              <h3 className="process__step-title">Entrega garantizada</h3>
              <p className="process__step-desc">
                Entregamos terminado, limpio y funcionando. Garantía escrita
                sobre materiales y mano de obra.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
