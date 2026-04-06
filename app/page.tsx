import { Hero } from "@/components/Hero";
import { TrustStats } from "@/components/TrustStats";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";

const jsonLdBusiness = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "RFORMA",
  description:
    "Empresa de remodelaciones en Santiago de Chile. Remodelación de baños, cocinas, casas, departamentos, ampliaciones de segundo piso, instalaciones eléctricas, gasfitería, pintura, pisos flotantes y remodelación integral.",
  url: "https://rforma.cl",
  telephone: "+56912345678",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santiago",
    addressRegion: "Región Metropolitana",
    addressCountry: "CL",
  },
  areaServed: {
    "@type": "City",
    name: "Santiago",
  },
  openingHours: "Mo-Sa 08:00-19:00",
  priceRange: "$$",
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cuánto cuesta remodelar un baño en Chile?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Un baño pequeño sencillo parte desde $800.000 CLP. Baños completos con cerámica, grifería y vanitorio nuevos van desde $1.500.000 a $4.000.000 CLP.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta remodelar una cocina en Santiago?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Una cocina pequeña económica parte desde $1.200.000 CLP. Cocinas modernas integrales van desde $3.000.000 a $8.000.000 CLP con diseño, materiales y mano de obra.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto demora una remodelación?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Un baño toma 5-10 días, una cocina 10-15 días, una remodelación integral 4-8 semanas, y una ampliación de segundo piso 6-12 semanas.",
      },
    },
    {
      "@type": "Question",
      name: "¿Necesito permisos para una ampliación de casa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Las remodelaciones interiores sin cambios estructurales no requieren permiso. Las ampliaciones de casas, segundo piso y casa pareada sí requieren permiso municipal. Gestionamos permisos y regularización de ampliaciones.",
      },
    },
    {
      "@type": "Question",
      name: "¿Trabajan en todas las comunas de Santiago?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, cubrimos toda la Región Metropolitana: Providencia, Las Condes, Ñuñoa, Santiago Centro, La Florida, Maipú, Vitacura, Peñalolén, La Reina, Lo Barnechea y más.",
      },
    },
    {
      "@type": "Question",
      name: "¿Ofrecen garantía en sus trabajos?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Todos nuestros proyectos incluyen garantía escrita sobre materiales y mano de obra en remodelaciones, ampliaciones, pintura, instalaciones eléctricas, gasfitería, tabiquería y pisos.",
      },
    },
    {
      "@type": "Question",
      name: "¿Remodelan oficinas y locales comerciales?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, realizamos remodelación de oficinas, habilitación y acondicionamiento de locales comerciales con tabiquería metalcon, cielo falso, pisos flotantes e instalaciones.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cómo es el proceso de cotización?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nos contactas, coordinamos visita gratuita, evaluamos tu espacio y en 48 horas recibes cotización detallada con itemizado de materiales, mano de obra y plazos.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <main>
        <Hero />
        <TrustStats />
        <Marquee />
        <Services />
        <Process />
        <About />
        <ContactForm />
        <FAQ />
        <Footer />
      </main>
    </>
  );
}
