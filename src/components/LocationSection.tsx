import { MapPin, Clock, Phone } from "lucide-react";

const LocationSection = () => {
  return (
    <section id="ubicacion" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">

          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                ¿Dónde encontrarnos?
              </h2>
              <p className="text-muted-foreground text-lg">
                Trae tu equipo a nuestro taller. Estamos ubicados en el centro de Corrientes, listos para devolverle la vida a tu celular.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border shadow-sm">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Dirección</h3>
                  <p className="text-muted-foreground">Corrientes, Argentina</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border shadow-sm">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Horarios de Atención</h3>
                  <p className="text-muted-foreground">Lunes a Viernes: 9:00 – 18:00</p>
                  <p className="text-muted-foreground">Sábados: 9:00 – 13:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg relative">
             <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d884.8821613568874!2d-58.80322466030441!3d-27.4839301241055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94456b0a56ec6f39%3A0x27262c068497bca1!2sNecochea%204041%2C%20W3402%20Corrientes!5e0!3m2!1ses-419!2sar!4v1770883679706!5m2!1ses-419!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
              title="Ubicación del taller"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocationSection;