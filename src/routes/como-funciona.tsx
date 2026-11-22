import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { title: "Como funciona — Nascens" },
      {
        name: "description",
        content:
          "Compartilhe sua situação, identificamos suas necessidades e mostramos caminhos de apoio cadastrados.",
      },
      { property: "og:title", content: "Como funciona o Nascens" },
      {
        property: "og:description",
        content: "Três passos para encontrar redes de apoio à gestante.",
      },
    ],
  }),
  component: () => (
    <PageShell>
      <HowItWorks />
      <CtaBand />
    </PageShell>
  ),
});
