import { AnimateOnScroll } from "./AnimateOnScroll";

export function ContactForm() {
  return (
    <section id="contacto" className="contact">
      <div className="container contact__inner">
        <AnimateOnScroll>
          <div className="contact__info">
            <span className="label">Contacto</span>
            <h2 className="contact__title">Cotiza tu remodelación</h2>
            <p className="contact__desc">
              Cuéntanos qué necesitas y te contactamos en menos de 24 horas con
              una propuesta personalizada. La visita de evaluación es sin costo
              en cualquier comuna de Santiago.
            </p>
            <div className="contact__details">
              <p className="contact__detail-item">
                <strong>Teléfono:</strong> +56 9 1234 5678
              </p>
              <p className="contact__detail-item">
                <strong>Email:</strong> contacto@rforma.cl
              </p>
              <p className="contact__detail-item">
                <strong>Horario:</strong> Lunes a Sábado, 8:00 — 19:00
              </p>
              <p className="contact__detail-item">
                <strong>Cobertura:</strong> Toda la Región Metropolitana
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={150}>
          <form className="contact__form" action="#" method="POST">
            <div className="form__group">
              <label className="form__label" htmlFor="nombre">
                Nombre
              </label>
              <input
                className="form__input"
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Tu nombre completo"
                required
              />
            </div>

            <div className="form__group">
              <label className="form__label" htmlFor="telefono">
                Teléfono
              </label>
              <input
                className="form__input"
                type="tel"
                id="telefono"
                name="telefono"
                placeholder="+56 9 1234 5678"
                required
              />
            </div>

            <div className="form__group">
              <label className="form__label" htmlFor="comuna">
                Comuna
              </label>
              <input
                className="form__input"
                type="text"
                id="comuna"
                name="comuna"
                placeholder="Ej: Providencia, Las Condes, Ñuñoa..."
              />
            </div>

            <div className="form__group">
              <label className="form__label" htmlFor="servicio">
                Tipo de servicio
              </label>
              <select className="form__select" id="servicio" name="servicio">
                <option value="">Selecciona un servicio</option>
                <option value="banos">Remodelación de baños</option>
                <option value="cocinas">Remodelación de cocinas</option>
                <option value="ampliaciones">Ampliación de casas</option>
                <option value="casas">Remodelación de casas</option>
                <option value="departamentos">
                  Remodelación de departamentos
                </option>
                <option value="pintura">Pintura interior o exterior</option>
                <option value="electricidad">Instalaciones eléctricas</option>
                <option value="gasfiteria">Gasfitería y sanitarios</option>
                <option value="tabiqueria">Tabiquería, cielos y pisos</option>
                <option value="integral">Remodelación integral</option>
                <option value="oficinas">
                  Oficinas o locales comerciales
                </option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="form__group">
              <label className="form__label" htmlFor="descripcion">
                Descripción del proyecto
              </label>
              <textarea
                className="form__textarea"
                id="descripcion"
                name="descripcion"
                placeholder="Cuéntanos qué necesitas: tipo de trabajo, tamaño aproximado del espacio..."
                rows={4}
              />
            </div>

            <button type="submit" className="form__submit">
              Enviar cotización
            </button>
          </form>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
