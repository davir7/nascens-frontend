
import { ArrowUpRight } from "lucide-react";

export function Inspiration() {
  return (
    <section
      aria-labelledby="inspiracao"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[0.8fr_1.2fr]"
    >
      {/* Fotografia de Santa Gianna */}
      <figure className="m-0 w-full">
        <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-gold/40 bg-cream">
          <img
            src="/images/santa-gianna.jpg"
            alt="Santa Gianna Beretta Molla"
            className="block h-full w-full object-cover object-[35%_center]"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Crédito discreto abaixo da fotografia */}
        <figcaption className="mt-3 text-center text-[10px] font-normal tracking-wide text-muted-foreground">
          Fonte: CHIESA DI MILANO
        </figcaption>
      </figure>

      {/* Texto da inspiração */}
      <div>
        <p className="eyebrow">Nossa inspiração</p>

        <h2
          id="inspiracao"
          className="mt-4 text-4xl font-medium text-primary md:text-5xl"
        >
          A inspiração por trás do Nascens
        </h2>

        <span aria-hidden className="gold-rule mt-6" />

        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Santa Gianna Beretta Molla (1922–1962) foi médica, esposa e mãe.
          Seu compromisso com a medicina, sua atenção às famílias e seu
          testemunho de fé inspiram os valores que deram origem ao Nascens:
          acolhimento, solidariedade, dignidade e respeito à vida.
        </p>

        <figure className="mt-8 border-l-2 border-gold pl-6">
          <blockquote className="font-serif text-2xl italic text-primary">
            “O amor é o sentimento mais bonito que o Senhor colocou na alma
            dos homens.”
          </blockquote>

          <figcaption className="mt-2 text-sm text-muted-foreground">
            — Santa Gianna Beretta Molla
          </figcaption>
        </figure>

        <a
          href="https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20040516_beretta-molla_po.html"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          Conheça sua história
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  );
}
