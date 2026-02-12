import { Search, Wrench, PackageCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Diagnóstico",
    description: "Evaluamos tu equipo de forma gratuita y te damos un presupuesto sin compromiso.",
  },
  {
    icon: Wrench,
    number: "02",
    title: "Reparación",
    description: "Realizamos la reparación con repuestos de calidad y técnicas profesionales.",
  },
  {
    icon: PackageCheck,
    number: "03",
    title: "Entrega",
    description: "Te entregamos tu equipo funcionando, con garantía escrita de 3 meses.",
  },
];

const ProcessTimeline = () => {
  return (
    <section id="proceso" className="bg-surface py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            ¿Cómo funciona?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Un proceso simple, transparente y sin sorpresas.
          </p>
        </div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* Connector line (desktop) */}
          <div className="absolute left-0 right-0 top-[3.75rem] hidden h-px bg-border md:block" />

          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center">
              <div className="relative mx-auto mb-5 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border border-border bg-card shadow-card">
                <step.icon className="h-7 w-7 text-primary" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
