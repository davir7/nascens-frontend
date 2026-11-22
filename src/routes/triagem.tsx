import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { TriageFlow } from "@/components/triage/TriageFlow";

export const Route = createFileRoute("/triagem")({
  head: () => ({
    meta: [
      { title: "Encontrar apoio — Nascens" },
      {
        name: "description",
        content:
          "Conte sua situação e encontre serviços de apoio à gestante cadastrados na sua região.",
      },
      { property: "og:title", content: "Encontrar apoio — Nascens" },
      {
        property: "og:description",
        content:
          "Triagem acolhedora com inteligência artificial para gestantes.",
      },
    ],
  }),
  component: () => (
    <PageShell>
      <TriageFlow />
    </PageShell>
  ),
});
