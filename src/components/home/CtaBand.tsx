import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="rounded-[2rem] bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
        <h2 className="text-4xl font-medium md:text-5xl">
          Você não precisa enfrentar isso sozinha.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
          Conte o que está acontecendo e encontre caminhos de apoio perto de
          você.
        </p>
        <Button
          asChild
          size="xl"
          variant="secondary"
          className="mt-8 rounded-full"
        >
          <Link to="/triagem">Encontrar apoio</Link>
        </Button>
      </div>
    </section>
  );
}
