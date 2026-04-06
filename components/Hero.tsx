"use client";

import dynamic from "next/dynamic";

const Scene3D = dynamic(
  () => import("@/components/Scene3D").then((m) => ({ default: m.Scene3D })),
  { ssr: false }
);

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="label hero__label">
            Empresa de remodelaciones en Santiago de Chile
          </span>
          <h1 className="hero__title">
            <span className="reveal-line">
              <span className="reveal-line__text">Remodelaciones</span>
            </span>
            <span className="reveal-line">
              <span className="reveal-line__text">en Santiago</span>
            </span>
            <span className="reveal-line">
              <span className="reveal-line__text">de Chile</span>
            </span>
          </h1>
          <p className="hero__subtitle">
            Remodelación de baños, cocinas, casas y departamentos. Ampliaciones
            de segundo piso y casa pareada. Pintura interior y exterior,
            instalaciones eléctricas, gasfitería, pisos flotantes, tabiquería
            metalcon y cielo falso. Más de 12 años ejecutando proyectos en toda
            la Región Metropolitana.
          </p>
          <div className="hero__actions">
            <a href="#contacto" className="btn btn--primary">
              Cotizar remodelación
            </a>
            <a href="#servicios" className="btn btn--outline">
              Ver servicios
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__visual-fallback" />
          <div className="scene3d-wrap">
            <Scene3D />
          </div>
        </div>
      </div>
    </section>
  );
}
