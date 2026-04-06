import { AnimateOnScroll } from "./AnimateOnScroll";

export function About() {
  return (
    <section className="about section">
      <div className="container about__inner">
        <AnimateOnScroll>
          <div className="about__main">
            <span className="label">Sobre nosotros</span>
            <p className="about__statement">
              Más de una década transformando hogares en Santiago. No vendemos
              paquetes genéricos — diseñamos soluciones a medida con materiales
              que duran y terminaciones que se notan.
            </p>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={150}>
          <div className="about__detail">
            <p>
              Somos una empresa de remodelaciones en Santiago con experiencia en
              remodelación de baños, cocinas, casas antiguas, departamentos y
              ampliaciones de segundo piso. También realizamos remodelación de
              oficinas, locales comerciales, pintura de fachadas e
              impermeabilización.
            </p>
            <p>
              Cada proyecto parte de escuchar lo que necesitas. Desde una
              renovación de baño pequeño hasta una remodelación integral con
              tabiquería metalcon, pisos flotantes, cerámica y cielo falso, nos
              hacemos cargo de principio a fin. Gestionamos permisos municipales
              y regularización de ampliaciones.
            </p>
            <p>
              Trabajamos en todas las comunas: Providencia, Las Condes, Ñuñoa,
              Santiago Centro, La Florida, Maipú, Vitacura, Peñalolén, La Reina,
              Macul, San Miguel, Puente Alto, Lo Barnechea y toda la Región
              Metropolitana.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
