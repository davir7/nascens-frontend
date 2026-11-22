import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Inspiration } from "@/components/home/Inspiration";
import { QuoteSection } from "@/components/home/QuoteSection";

export const Route = createFileRoute("/inspiracao")({
  head: () => ({
    meta: [
      { title: "Nossa inspiração — Nascens" },
      {
        name: "description",
        content:
          "Santa Gianna Beretta Molla, médica, esposa e mãe, inspira os valores do Nascens.",
      },
      { property: "og:title", content: "A inspiração por trás do Nascens" },
      {
        property: "og:description",
        content: "Acolhimento, solidariedade, dignidade e respeito à vida.",
      },
    ],
  }),
  component: () => (
    <PageShell>
      <Inspiration />
      <QuoteSection />
    </PageShell>
  ),
});
