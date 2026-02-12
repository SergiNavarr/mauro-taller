import { MapPin, Clock, Smartphone, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer id="ubicacion" className="border-t border-border bg-surface">
      <div className="container py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand + Location */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Smartphone className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-base font-bold text-foreground">Técnico Pro</span>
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

          {/* Map placeholder */}
          <div className="flex items-center justify-center rounded-2xl border border-border bg-card md:col-span-1">
            <div className="flex flex-col items-center gap-2 p-10 text-muted-foreground">
              <MapPin className="h-8 w-8" />
              <span className="text-sm">Mapa próximamente</span>
            </div>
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
              © 2026 Técnico Pro. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
