import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-nascens.jpg";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
      <div className="animate-rise">
        <p className="eyebrow">Acolhimento · Orientação · Rede de apoio</p>
        <h1 className="mt-6 text-5xl font-medium leading-[1.05] text-primary md:text-7xl">
          Toda vida merece acolhimento.{" "}
          <em className="font-normal text-accent">Toda mãe merece apoio.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          O Nascens conecta gestantes a informações, orientação e redes de
          apoio, ajudando a encontrar caminhos diante das dificuldades da
          maternidade.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild variant="hero" size="xl">
            <Link to="/triagem">
              Encontrar apoio <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="quiet" size="xl">
            <Link to="/como-funciona">Conheça o Nascens</Link>
          </Button>
        </div>
      </div>
      <div className="relative animate-rise [animation-delay:150ms]">
        <div
          aria-hidden
          className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-gold/50"
        />
        <img
          src={hero}
          alt="Gestante em luz natural com as mãos sobre a barriga"
          width={1200}
          height={1440}
          className="relative aspect-[5/6] w-full rounded-[2rem] object-cover shadow-lift"
        />
      </div>
    </section>
  );
}
