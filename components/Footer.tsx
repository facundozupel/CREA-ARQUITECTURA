export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__brand-name">RFORMA</div>
            <p className="footer__brand-desc">
              Empresa de remodelaciones en Santiago de Chile. Remodelación de
              baños, cocinas, casas, departamentos, ampliaciones de segundo piso
              y remodelación integral con más de 12 años de experiencia.
            </p>
          </div>

          <div>
            <div className="footer__heading">Remodelaciones</div>
            <div className="footer__links">
              <a href="#servicios">Remodelación de baños</a>
              <a href="#servicios">Remodelación de cocinas</a>
              <a href="#servicios">Remodelación de casas</a>
              <a href="#servicios">Remodelación de departamentos</a>
              <a href="#servicios">Remodelación integral</a>
              <a href="#servicios">Remodelación de oficinas</a>
              <a href="#servicios">Locales comerciales</a>
            </div>
          </div>

          <div>
            <div className="footer__heading">Construcción y servicios</div>
            <div className="footer__links">
              <a href="#servicios">Ampliación de casas</a>
              <a href="#servicios">Ampliación segundo piso</a>
              <a href="#servicios">Pintura interior y exterior</a>
              <a href="#servicios">Instalaciones eléctricas</a>
              <a href="#servicios">Gasfitería y sanitarios</a>
              <a href="#servicios">Tabiquería metalcon</a>
              <a href="#servicios">Cielo falso</a>
              <a href="#servicios">Pisos flotantes</a>
            </div>
          </div>

          <div>
            <div className="footer__heading">Contacto</div>
            <div className="footer__links">
              <p>+56 9 1234 5678</p>
              <p>contacto@rforma.cl</p>
              <p>Santiago, Chile</p>
              <p>Lunes a Sábado, 8:00 — 19:00</p>
            </div>
          </div>
        </div>

        <div className="footer__copy">
          &copy; {new Date().getFullYear()} RFORMA — Remodelaciones en Santiago
          de Chile. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
