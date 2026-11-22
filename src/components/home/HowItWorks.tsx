import { MessageCircleHeart, Sparkles, MapPinned, Info } from "lucide-react";

const steps = [
  {
    icon: MessageCircleHeart,
    title: "Compartilhe sua situação",
    text: "Você descreve, com suas palavras, as dificuldades que está enfrentando.",
  },
  {
    icon: Sparkles,
    title: "Identificamos suas necessidades",
    text: "Nossa inteligência artificial analisa o relato e identifica possíveis áreas de apoio.",
  },
  {
    icon: MapPinned,
    title: "Encontre caminhos de apoio",
    text: "Apresentamos instituições e serviços cadastrados compatíveis com sua localização e necessidades.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="como-funciona"
      className="mx-auto max-w-6xl px-6 py-20"
    >
      <p className="eyebrow">Como funciona</p>
      <h2
        id="como-funciona"
        className="mt-4 max-w-2xl text-4xl font-medium text-primary md:text-5xl"
      >
        Três passos simples, no seu tempo.
      </h2>
      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="group rounded-2xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="flex items-center justify-between">
              <s.icon aria-hidden className="size-6 text-accent" />
              <span className="font-serif text-3xl text-gold">0{i + 1}</span>
            </div>
            <h3 className="mt-8 text-2xl font-semibold text-primary">
              {s.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {s.text}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-8 flex items-start gap-2 rounded-xl bg-cream px-5 py-4 text-sm text-muted-foreground">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />O
        Nascens não substitui assistência médica, psicológica, jurídica ou
        atendimento de emergência.
      </p>
    </section>
  );
}
