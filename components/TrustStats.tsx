import { AnimateOnScroll } from "./AnimateOnScroll";
import { AnimatedCounter } from "./AnimatedCounter";

export function TrustStats() {
  return (
    <section className="stats">
      <div className="container stats__inner">
        <AnimateOnScroll delay={0}>
          <div className="stat">
            <div className="stat__number">
              <AnimatedCounter prefix="+" end={12} />
            </div>
            <div className="stat__label">Años de experiencia</div>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={120}>
          <div className="stat">
            <div className="stat__number">
              <AnimatedCounter prefix="+" end={850} />
            </div>
            <div className="stat__label">Proyectos entregados</div>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={240}>
          <div className="stat">
            <div className="stat__number">
              <AnimatedCounter end={98} suffix="%" />
            </div>
            <div className="stat__label">Clientes satisfechos</div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
