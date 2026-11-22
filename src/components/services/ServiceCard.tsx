import {
  ExternalLink,
  Globe,
  MapPin,
  Phone,
  CalendarCheck,
  Building2,
} from "lucide-react";
import type { SupportService } from "@/types/triage";

const isPresencial = (m: string) =>
  /presencial|in_person|in-person|h[ií]brid/i.test(m);

function formatDate(d: string) {
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? d : dt.toLocaleDateString("pt-BR");
}

export function ServiceCard({ service: s }: { service: SupportService }) {
  const mapUrl =
    s.address && isPresencial(s.modality)
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.address}, ${s.city} - ${s.state}`)}`
      : null;
  return (
    <article className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift md:p-8">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
        <Building2 aria-hidden className="size-3.5" /> {s.institutionName}
      </p>
      <h3 className="mt-3 text-2xl font-semibold text-primary">{s.title}</h3>
      <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
        {s.description}
      </p>
      <dl className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="inline font-semibold">Modalidade: </dt>
          <dd className="inline text-muted-foreground">{s.modality}</dd>
        </div>
        <div>
          <dt className="inline font-semibold">Local: </dt>
          <dd className="inline text-muted-foreground">
            {s.city} – {s.state}
          </dd>
        </div>
        {s.coverage && (
          <div>
            <dt className="inline font-semibold">Abrangência: </dt>
            <dd className="inline text-muted-foreground">{s.coverage}</dd>
          </div>
        )}
        {s.address && (
          <div className="sm:col-span-2">
            <dt className="inline font-semibold">Endereço: </dt>
            <dd className="inline text-muted-foreground">{s.address}</dd>
          </div>
        )}
      </dl>
      <div className="mt-6 flex flex-wrap gap-2">
        {s.phone && (
          <a
            href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <Phone aria-hidden className="size-4" /> {s.phone}
          </a>
        )}
        {s.website && (
          <a
            href={s.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 px-4 py-2 text-sm text-primary hover:bg-primary/5"
          >
            <Globe aria-hidden className="size-4" /> Site
          </a>
        )}
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 px-4 py-2 text-sm text-primary hover:bg-primary/5"
          >
            <MapPin aria-hidden className="size-4" /> Ver no mapa
          </a>
        )}
        {s.sourceUrl && (
          <a
            href={s.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-accent underline-offset-4 hover:underline"
          >
            Fonte institucional{" "}
            <ExternalLink aria-hidden className="size-3.5" />
          </a>
        )}
      </div>
      {s.lastVerifiedAt && (
        <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarCheck aria-hidden className="size-3.5" /> Última verificação
          documental: {formatDate(s.lastVerifiedAt)}
        </p>
      )}
    </article>
  );
}
