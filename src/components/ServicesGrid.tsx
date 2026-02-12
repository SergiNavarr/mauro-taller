import { Monitor, Battery, Cpu, Droplets } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Cambio de Módulo",
    description: "Pantallas originales y compatibles para todas las marcas. Instalación profesional con garantía.",
    span: "lg:col-span-2",
  },
  {
    icon: Battery,
    title: "Cambio de Batería",
    description: "Baterías certificadas que devuelven la autonomía original a tu equipo.",
    span: "",
  },
  {
    icon: Cpu,
    title: "Micro-soldadura",
    description: "Reparaciones a nivel de placa madre con equipamiento de precisión.",
    span: "",
  },
  {
    icon: Droplets,
    title: "Recuperación de Equipos Mojados",
    description: "Limpieza ultrasónica y tratamiento anti-corrosión para equipos con daño por líquido.",
    span: "lg:col-span-2",
  },
];

const ServicesGrid = () => {
  return (
    <section id="servicios" className="bg-background py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Nuestros servicios
          </h2>
          <p className="mt-3 text-muted-foreground">
            Soluciones profesionales para cada problema de tu dispositivo.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 ${service.span}`}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
                <service.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
