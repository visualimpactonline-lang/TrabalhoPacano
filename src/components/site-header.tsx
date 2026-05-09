import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-warm text-primary-foreground shadow-soft">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Casalar
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#categorias" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Categorias
          </a>
          <a href="#como-funciona" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Como funciona
          </a>
          <a href="#prestadores" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Para prestadores
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/painel/prestador"
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:inline-flex"
          >
            Painel
          </Link>
          <Link
            to="/cadastro/prestador"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
          >
            Anunciar serviço
          </Link>
        </div>
      </div>
    </header>
  );
}
