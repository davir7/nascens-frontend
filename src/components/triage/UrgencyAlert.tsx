import { AlertTriangle } from "lucide-react";
import type { Urgency } from "@/types/triage";

const TYPE_LABEL: Record<string, string> = {
  MEDICAL: "Possível urgência médica",
  VIOLENCE: "Possível situação de violência",
  SELF_HARM: "Possível risco à sua vida",
};

export function UrgencyAlert({ urgency }: { urgency: Urgency }) {
  return (
    <section
      role="alert"
      aria-labelledby="urgencia-titulo"
      className="rounded-2xl border-2 border-destructive bg-urgent-bg p-6 md:p-8"
    >
      <h2
        id="urgencia-titulo"
        className="flex items-center gap-3 font-sans text-xl font-bold text-destructive"
      >
        <AlertTriangle aria-hidden className="size-6 shrink-0" /> Procure ajuda
        agora
      </h2>
      {urgency.types.length > 0 && (
        <p className="mt-2 text-sm font-semibold text-foreground">
          {urgency.types.map((t) => TYPE_LABEL[t] ?? t).join(" · ")}
        </p>
      )}
      {urgency.actions.length > 0 && (
        <ul className="mt-5 space-y-3">
          {urgency.actions.map((a, i) => (
            <li
              key={i}
              className="flex gap-3 text-base leading-relaxed text-foreground"
            >
              <span
                aria-hidden
                className="mt-2 size-2 shrink-0 rounded-full bg-destructive"
              />{" "}
              {a}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
