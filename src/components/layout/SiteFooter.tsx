import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-cream/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold text-primary">
            Nascens<span className="text-gold">.</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Toda vida merece acolhimento. Toda mãe merece apoio.
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">
            Protótipo experimental
          </p>
          <p className="mt-2">
            Projeto acadêmico em desenvolvimento. Não é um serviço validado para
            atendimento real e não substitui assistência médica, psicológica,
            jurídica ou de emergência.
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">Em emergência</p>
          <p className="mt-2">
            SAMU 192 · Polícia 190 · Central da Mulher 180 · CVV 188
          </p>
          <Link
            to="/triagem"
            className="mt-3 inline-block text-primary underline-offset-4 hover:underline"
          >
            Encontrar apoio
          </Link>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">
        Nascens não é uma instituição oficial da Igreja Católica.
      </p>
    </footer>
  );
}
