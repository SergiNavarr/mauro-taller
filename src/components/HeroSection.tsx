import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-workbench.jpg";

const WHATSAPP_URL = "https://wa.me/5493794000000?text=Hola,%20quiero%20pedir%20un%20presupuesto";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container py-20 md:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <div className="max-w-xl animate-fade-up">
            <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Tu celular,{" "}
              <span className="text-primary">como nuevo.</span>
            </h1>
            <p className="mt-2 text-xl font-semibold text-foreground md:text-2xl">
              Reparación técnica profesional.
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Especialistas en iPhone y Android. Diagnóstico preciso, repuestos
              de calidad y garantía escrita.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full px-7 shadow-elevated">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Pedir Presupuesto
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-7"
              >
                <a href="#servicios">Ver Servicios</a>
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="animate-fade-up [animation-delay:200ms] opacity-0">
            <div className="overflow-hidden rounded-2xl shadow-card-hover">
              <img
                src={heroImage}
                alt="Mesa de trabajo de reparación de celulares con herramientas profesionales"
                className="h-auto w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
