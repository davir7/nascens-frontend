import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { QuoteSection } from "@/components/home/QuoteSection";
import { Inspiration } from "@/components/home/Inspiration";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nascens — Acolhimento e apoio para gestantes" },
      {
        name: "description",
        content:
          "O Nascens conecta gestantes a informações, orientação e redes de apoio diante das dificuldades da maternidade.",
      },
      { property: "og:title", content: "Nascens — Toda mãe merece apoio" },
      {
        property: "og:description",
        content:
          "Acolhimento, orientação e redes de apoio para gestantes no Brasil.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <HowItWorks />
      <QuoteSection />
      <Inspiration />
      <CtaBand />
    </PageShell>
  );
}
