
import {
  HeartHandshake,
  Quote,
  Info,
  CheckCircle2,
} from "lucide-react";

import type { TriageResponse } from "@/types/triage";
import { needLabel } from "@/lib/needs";
import { ServiceCard } from "@/components/services/ServiceCard";
import { UrgencyAlert } from "./UrgencyAlert";

export function TriageResults({
  result,
}: {
  result: TriageResponse;
}) {
  const urgent = result.urgency.detected;

  // Alertas críticos têm prioridade absoluta.
  if (urgent) {
    return (
      <div className="space-y-8">
        <UrgencyAlert urgency={result.urgency} />
      </div>
    );
  }

  const hasNeeds = result.needs.length > 0;
  const hasServices = result.services.length > 0;

  const hasCoverageData =
    Array.isArray(result.needsWithServices) &&
    Array.isArray(result.needsWithoutServices);

  const coveredNeeds = new Set(
    result.needsWithServices ?? []
  );

  const uncoveredNeeds = new Set(
    result.needsWithoutServices ?? []
  );

  return (
    <div className="space-y-12">

      {/* Necessidades e cobertura */}
      {hasNeeds && (
        <section aria-labelledby="necessidades">
          <p className="eyebrow">
            Necessidades identificadas
          </p>

          <h2
            id="necessidades"
            className="mt-3 text-3xl font-medium text-primary"
          >
            O que percebemos no seu relato
          </h2>

          <ul className="mt-6 space-y-3">
            {result.needs.map((need) => {
              const covered = coveredNeeds.has(need);
              const uncovered = uncoveredNeeds.has(need);

              return (
                <li
                  key={need}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-medium text-primary">
                    {needLabel(need)}
                  </span>

                  {hasCoverageData && covered && (
                    <span className="inline-flex items-center gap-2 text-sm text-accent">
                      <CheckCircle2
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                      Serviço correspondente cadastrado
                    </span>
                  )}

                  {hasCoverageData && uncovered && (
                    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <Info
                        aria-hidden="true"
                        className="size-4 shrink-0 text-gold"
                      />
                      Sem serviço correspondente encontrado
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Essas categorias representam possíveis necessidades
            identificadas a partir do seu relato. Elas não
            representam diagnóstico ou avaliação profissional.
          </p>

          {hasCoverageData && uncoveredNeeds.size > 0 && (
            <div
              role="note"
              className="mt-5 flex gap-3 rounded-xl border border-border bg-cream px-5 py-4"
            >
              <Info
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-accent"
              />

              <p className="text-sm leading-relaxed text-muted-foreground">
                Para algumas necessidades, ainda não encontramos
                serviços correspondentes cadastrados para sua
                localização. Isso não significa que esses
                serviços não existam na sua região.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Evidências */}
      {result.evidence.length > 0 && (
        <section aria-labelledby="evidencias">
          <h3
            id="evidencias"
            className="text-xl font-semibold text-primary"
          >
            Trechos que fundamentaram a análise
          </h3>

          <ul className="mt-4 space-y-3">
            {result.evidence.map((evidence, index) => (
              <li
                key={`${evidence.need}-${index}`}
                className="flex gap-3 rounded-xl bg-cream px-5 py-4"
              >
                <Quote
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-gold"
                />

                <div>
                  <p className="font-serif text-lg italic text-foreground">
                    “{evidence.excerpt}”
                  </p>

                  <p className="mt-1 text-xs uppercase tracking-widest text-accent">
                    {needLabel(evidence.need)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Recomendações */}
      <section aria-labelledby="servicos">
        <p className="eyebrow">
          Caminhos de apoio
        </p>

        <h2
          id="servicos"
          className="mt-3 text-3xl font-medium text-primary"
        >
          Serviços cadastrados
        </h2>

        {hasServices ? (
          <div className="mt-6 space-y-5">
            {result.services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 flex gap-4 rounded-2xl border border-border bg-card p-6">
            <HeartHandshake
              aria-hidden="true"
              className="size-6 shrink-0 text-accent"
            />

            <div className="space-y-2">
              <h3 className="font-semibold text-primary">
                Ainda não encontramos um encaminhamento
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Nossa base ainda não possui serviços cadastrados
                compatíveis com sua situação e localização.
                Isso não significa que não exista apoio na
                sua região.
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground">
                A rede socioassistencial e os serviços públicos
                de saúde do município podem oferecer informações
                sobre alternativas disponíveis.
              </p>
            </div>
          </div>
        )}

        <div
          role="note"
          className="mt-6 flex gap-3 rounded-xl bg-cream px-5 py-4"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-accent"
          />

          <p className="text-sm leading-relaxed text-muted-foreground">
            Um serviço correspondente significa apenas que ele
            possui uma associação cadastrada com a necessidade
            identificada. Isso não garante atendimento,
            disponibilidade, vagas ou concessão de benefícios.
            Confirme as informações diretamente com a instituição.
          </p>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          As informações vêm de fontes institucionais cadastradas
          e podem mudar. O Nascens está em fase experimental e
          não substitui atendimento médico, psicológico,
          jurídico ou assistência profissional.
        </p>
      </section>
    </div>
  );
}
