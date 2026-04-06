@AGENTS.md

# CREA ARQUITECTURA — Remodelaciones en Santiago de Chile

## Proyecto

Sitio web de servicios de remodelaciones orientado a captar clientes en Santiago de Chile mediante SEO.
Genera leads a través de formularios de cotización. Repo: `facundozupel/CREA-ARQUITECTURA`.

## Stack

- **Framework:** Next.js 16.2.2 (App Router, Turbopack)
- **React:** 19.2.4
- **3D:** Three.js + @react-three/fiber v9 + @react-three/drei v10
- **Estilos:** CSS puro (globals.css + sections.css), sin Tailwind
- **Fuentes:** DM Serif Display (headings) + Outfit (body) via next/font/google
- **Deploy:** Estático (`next build` genera páginas estáticas)

## Arquitectura de archivos

```
app/
  layout.tsx        — Root layout, fonts, metadata, imports Header + Background
  page.tsx          — Home: JSON-LD schemas + composición de secciones
  globals.css       — Design system: tokens, reset, botones, animaciones, marquee, partículas
  sections.css      — Estilos por sección: header, hero, stats, services, process, about, contact, faq, footer

components/
  Header.tsx        — "use client" — header fijo con scroll detection
  Hero.tsx          — "use client" — h1 con text reveal + Scene3D (dynamic import, ssr:false)
  Scene3D.tsx       — "use client" — plano arquitectónico 3D: Grid + Line + Float (drei), cámara orbita
  Background.tsx    — "use client" — canvas fijo full-page: partículas flotantes + líneas drifting
  TrustStats.tsx    — stats con AnimatedCounter
  AnimatedCounter.tsx — "use client" — contador 0→N con IntersectionObserver + rAF
  AnimateOnScroll.tsx — "use client" — wrapper fade-up/in/left/right al entrar viewport
  Marquee.tsx       — ticker horizontal CSS con keywords de servicios
  Services.tsx      — 4 featured cards (2×2) + 6 compact cards (3×2), priorizado por keyword research
  Process.tsx       — 4 pasos con AnimateOnScroll stagger
  About.tsx         — editorial split layout
  ContactForm.tsx   — formulario de cotización (nombre, tel, comuna, servicio, descripción)
  FAQ.tsx           — 8 preguntas con <details> nativo
  Footer.tsx        — 4 columnas: marca, remodelaciones, construcción, contacto
```

## Diseño

- **Paleta:** off-white `#fafaf8`, negro `#111`, pasteles (green `#c8d5b9`, rose `#d4b5b0`, blue `#b8c5d6`, gold `#d9c9a3`)
- **Estética:** minimalista, galería, blanco roto con negro y acentos pastel
- **3D Hero:** plano de departamento (paredes, fixtures, cotas) sobre grilla tipo blueprint, cámara orbita lentamente
- **3D Background:** ~220 partículas pastel flotantes + 12 líneas arquitectónicas que oscilan, canvas fixed z-index 0
- **Animaciones:** text reveal (clip-path stagger), fade-up on scroll (IntersectionObserver), contadores animados, shimmer en cards, marquee continuo, floating circles CSS

## SEO

- **Keyword principal:** "remodelaciones en Santiago de Chile"
- **Fuente de datos:** keyword-research-remodelaciones-santiago.md (DataForSEO, Abril 2026)
- **Terminología:** usar siempre chilenismos (remodelación no reforma, gasfíter no plomero, departamento no piso, metalcon no pladur, cielo falso no falso techo, casa pareada no adosada, cotización no presupuesto)
- **Schema:** HomeAndConstructionBusiness + FAQPage JSON-LD en page.tsx
- **Servicios priorizados por volumen:**
  1. Remodelación de baños (720/mes)
  2. Remodelación de cocinas (480/mes)
  3. Ampliación de casas (700+/mes, competencia LOW)
  4. Remodelación de casas (260/mes, KD:5)
- **Contenido semántico clave que debe mantenerse:** cerámica para baños, pisos flotantes, casa pareada, segundo piso, regularización, fachadas, oficinas, locales comerciales, impermeabilización, metalcon, cielo falso, certificación SEC

## Convenciones

- CSS: BEM-like con prefijos por sección (`.hero__`, `.services__`, `.featured-card__`)
- Variables CSS en `:root` para todo (colores, tipografía, spacing, sombras)
- Componentes Three.js siempre con `"use client"` y carga dinámica `ssr: false`
- Animaciones scroll: usar `<AnimateOnScroll>` wrapper, no animar individualmente
- Responsive: 3 breakpoints — desktop (>1024), tablet (769-1024), mobile (≤768)
- No mostrar datos internos de SEO (volumen, KD, CPC) en la UI visible

## Documentación relacionada

- `../CONTEXTO-PROYECTO.md` — definición completa del proyecto, mercado, servicios, arquitectura web propuesta
- `../keyword-research-remodelaciones-santiago.md` — keyword research completo con DataForSEO
