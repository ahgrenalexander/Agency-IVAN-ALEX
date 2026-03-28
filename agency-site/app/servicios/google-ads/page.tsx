import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/site/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Google Ads",
  description:
    "Search, Performance Max, Shopping y YouTube: campañas en Google alineadas con intención y margen.",
};

const bullets = [
  "Search con estructura SKAG/STAG o temática según tu cuenta",
  "Performance Max con feeds, señales y exclusiones donde aplica",
  "Shopping y listas de producto alineadas con inventario",
  "YouTube y Demand Gen para descubrimiento y remarketing",
  "Conversiones mejoradas y vinculación con CRM cuando es posible",
];

export default function GoogleAdsPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Badge variant="secondary">Google Ads</Badge>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Intención de búsqueda + escala con PMax y Shopping
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Ajustamos Google Ads a tu modelo: e-commerce, leads locales o B2B.
          Priorizamos consultas que compran y evitamos inflar volumen con
          tráfico irrelevante.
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
            Hablar de Google Ads
          </Link>
          <Link
            href="/servicios/meta-ads"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Ver Meta Ads
          </Link>
        </div>
      </Section>
    </>
  );
}
