import { ShieldCheck, Clock, BadgeDollarSign } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Garantía de 3 meses",
    description: "Todas las reparaciones incluyen garantía escrita.",
  },
  {
    icon: Clock,
    title: "Reparaciones en el día",
    description: "La mayoría de los trabajos se entregan el mismo día.",
  },
  {
    icon: BadgeDollarSign,
    title: "Presupuesto sin cargo",
    description: "Diagnóstico gratuito, sin compromiso.",
  },
];

const TrustBanner = () => {
  return (
    <section className="border-y border-border bg-surface">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBanner;
