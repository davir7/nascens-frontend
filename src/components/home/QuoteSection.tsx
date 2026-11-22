export function QuoteSection() {
  return (
    <section aria-label="Citação de São João Paulo II" className="bg-cream">
      <figure className="mx-auto max-w-4xl px-6 py-28 text-center">
        <span aria-hidden className="gold-rule mx-auto" />
        <blockquote className="mt-10 font-serif text-3xl italic leading-snug text-primary md:text-5xl">
          “Obrigado a ti, mulher-mãe, que te fazes ventre do ser humano na
          alegria e no sofrimento de uma experiência única...”
        </blockquote>
        <figcaption className="mt-10 text-sm text-muted-foreground">
          — São João Paulo II,{" "}
          <a
            className="text-accent underline-offset-4 hover:underline"
            href="https://www.vatican.va/content/john-paul-ii/pt/letters/1995/documents/hf_jp-ii_let_29061995_women.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Carta às Mulheres, 1995
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
