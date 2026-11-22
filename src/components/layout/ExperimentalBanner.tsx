import { FlaskConical } from "lucide-react";

export function ExperimentalBanner() {
  return (
    <div
      role="note"
      className="bg-primary px-6 py-2 text-center text-xs text-primary-foreground"
    >
      <FlaskConical
        aria-hidden
        className="mr-1.5 inline size-3.5 align-[-2px]"
      />
      Protótipo acadêmico em fase experimental — evite compartilhar dados
      pessoais identificáveis.
    </div>
  );
}
