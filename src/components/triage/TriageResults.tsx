import { HeartHandshake, Quote } from "lucide-react";
import type { TriageResponse } from "@/types/triage";
import { needLabel } from "@/lib/needs";
import { ServiceCard } from "@/components/services/ServiceCard";
import { UrgencyAlert } from "./UrgencyAlert";

export function TriageResults({ result }: { result: TriageResponse }) {
  const urgent = result.urgency.detected;
  return (
    <div className="space-y-12">
      {urgent && <UrgencyAlert urgency={result.urgency} />}

      {result.needs.length > 0 && (
        <section aria-labelledby="necessidades">
          <p className="eyebrow">Necessidades identificadas</p>
          <h2 id="necessidades" className="mt-3 text-3xl font-medium text-primary">O que percebemos no seu relato</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {result.needs.map((n) => (
              <li key={n} className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-medium text-primary">{needLabel(n)}</li>
            ))}
          </ul>
        </section>
      )}

      {result.evidence.length > 0 && (
        <section aria-labelledby="evidencias">
          <h3 id="evidencias" className="text-xl font-semibold text-primary">Trechos que fundamentaram a análise</h3>
          <ul className="mt-4 space-y-3">
            {result.evidence.map((e, i) => (
              <li key={i} className="flex gap-3 rounded-xl bg-cream px-5 py-4">
                <Quote aria-hidden className="mt-1 size-4 shrink-0 text-gold" />
                <div>
                  <p className="font-serif text-lg italic text-foreground">“{e.excerpt}”</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-accent">{needLabel(e.need)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="servicos">
        <p className="eyebrow">Caminhos de apoio</p>
        <h2 id="servicos" className="mt-3 text-3xl font-medium text-primary">Serviços cadastrados</h2>
        {result.services.length > 0 ? (
          <div className="mt-6 space-y-5">
            {result.services.map((s) => <ServiceCard key={s.id} service={s} />)}
          </div>
        ) : (
          <div className="mt-6 flex gap-4 rounded-2xl border border-border bg-card p-6">
            <HeartHandshake aria-hidden className="size-6 shrink-0 text-accent" />
            <p className="leading-relaxed text-muted-foreground">
              Ainda não encontramos encaminhamentos cadastrados compatíveis com sua situação e localização. Isso não significa que não exista apoio na sua região — nossa base ainda está em construção. Postos de saúde e o CRAS do seu município podem orientar sobre serviços locais.
            </p>
          </div>
        )}
        <p className="mt-6 text-xs text-muted-foreground">
          As informações vêm de fontes institucionais cadastradas e podem mudar. Confirme diretamente com a instituição. O Nascens não garante a concessão de benefícios nem substitui atendimento profissional.
        </p>
      </section>
    </div>
  );
}
