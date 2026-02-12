import { MapPin, Clock, Smartphone, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer id="ubicacion" className="border-t border-border bg-surface">
      <div className="container py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand + Location */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Smartphone className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-base font-bold text-foreground">Mauro</span>
              </div>
              
              <div className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Corrientes, Argentina</span>
              </div>
              
              <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p>Lunes a Viernes: 9:00 – 18:00</p>
                  <p>Sábados: 9:00 – 13:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card md:col-span-1 h-[250px] md:h-auto shadow-sm">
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

          {/* Social */}
          <div className="flex flex-col items-start md:items-end justify-between">
            <div>
              <h4 className="text-sm font-semibold text-foreground">Seguinos</h4>
              <div className="mt-3 flex gap-3">
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-primary hover:border-primary/30"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-primary hover:border-primary/30"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
            <p className="mt-6 text-xs text-muted-foreground md:mt-0">
              © 2026 Mauro Navarro. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;