import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/site/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Meta Ads",
  description:
    "Estrategia y gestión de campañas en Facebook e Instagram: prospección, retargeting, catálogo y creatividad.",
};

const bullets = [
  "Estructura de campañas alineada con tu funnel y márgenes",
  "Creatividades en rotación: estáticos, carrusel, Reels y UGC",
  "Eventos y CAPI para mejorar señal sin incumplir privacidad",
  "Audiencias de valor y exclusiones para reducir solapamiento",
  "Informes con contexto: no solo capturas, sino decisiones",
];

export default function MetaAdsPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Badge variant="secondary">Meta Ads</Badge>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Campañas en Facebook e Instagram que convierten
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Combinamos alcance frío, remarketing y catálogo con un plan creativo
          que se renueva cada semana. El objetivo es estabilizar costes y
          escalar solo cuando la economía del anuncio lo permite.
        </p>
      </Section>
      <Section className="pt-0">
        <h2 className="text-xl font-semibold">Qué incluye</h2>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-sm text-muted-foreground sm:text-base">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contacto" className={cn(buttonVariants({ size: "lg" }))}>
            Hablar de Meta Ads
          </Link>
          <Link
            href="/servicios/google-ads"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Ver Google Ads
          </Link>
        </div>
      </Section>
    </>
  );
}
