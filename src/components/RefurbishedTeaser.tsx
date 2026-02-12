import { Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const RefurbishedTeaser = () => {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-card md:p-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Smartphone className="h-7 w-7 text-primary" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Celulares Reacondicionados
          </h2>
          <p className="mt-3 text-muted-foreground">
            También vendemos equipos verificados, revisados y con garantía.
            Calidad comprobada a precios accesibles.
          </p>
          <Button
            variant="outline"
            size="lg"
            className="mt-7 rounded-full px-7"
            disabled
          >
            Ver Stock
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">Próximamente</p>
        </div>
      </div>
    </section>
  );
};

export default RefurbishedTeaser;
