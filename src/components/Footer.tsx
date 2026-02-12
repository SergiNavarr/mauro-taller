import { Smartphone, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
        
        {/* Marca y Copyright */}
        <div className="flex flex-col items-center gap-2 md:items-start">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Smartphone className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Mauro</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 Mauro Navarro. Todos los derechos reservados.
          </p>
        </div>

        {/* Redes Sociales */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            aria-label="Facebook"
          >
            <Facebook className="h-5 w-5" />
          </a>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;