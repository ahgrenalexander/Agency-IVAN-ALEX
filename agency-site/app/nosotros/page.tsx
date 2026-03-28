import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/site/section";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Equipo de performance marketing en España: Meta Ads, Google Ads y analítica.",
};

export default function NosotrosPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <p className="text-sm font-medium text-primary">Nosotros</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Especialistas en paid media, con los pies en el P&L
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          {site.name} nace de la frustración con informes bonitos que no
          cambiaban decisiones. Trabajamos desde España con marcas que venden
          online o generan leads en mercados hispanohablantes y Europa.
        </p>
      </Section>
      <Section className="pt-0">
        <div className="max-w-2xl space-y-6 text-sm text-muted-foreground sm:text-base">
          <p>
            Combinamos experiencia en plataformas (Meta, Google) con criterio
            de negocio: márgenes, estacionalidad y capacidad operativa del
            cliente importan tanto como el CTR.
          </p>
          <p>
            No somos “agencia de cientos de cuentas”: limitamos cartera para
            dar respuesta rápida y mantener contexto. Si no encajamos, te lo
            decimos en la primera conversación.
          </p>
          <p>
            <strong className="text-foreground">Partner badges:</strong> solo
            los mostramos si el estado está vigente en Meta / Google. Mientras
            tanto, el trabajo habla a través de casos y referencias.
          </p>
        </div>
        <div className="mt-10">
          <Link href="/contacto" className={cn(buttonVariants({ size: "lg" }))}>
            Conocernos mejor
          </Link>
        </div>
      </Section>
    </>
  );
}
