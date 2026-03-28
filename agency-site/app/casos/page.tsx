import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/site/section";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Casos",
  description:
    "Ejemplos de proyectos en Meta Ads y Google Ads: e-commerce, leads y SaaS.",
};

const cases = [
  {
    title: "Retail moda omnicanal",
    industry: "E-commerce",
    stack: ["Meta", "Google PMax", "Feed"],
    challenge: "CPA alto en temporada baja y creatividades agotadas.",
    approach:
      "Nueva jerarquía de campañas, segmentación de catálogo y batería UGC con test semanal.",
    outcome: "CPA –32 % con volumen de conversiones estable en 90 días.",
  },
  {
    title: "Servicios profesionales",
    industry: "Lead gen local",
    stack: ["Google Search", "LPs"],
    challenge: "Leads de baja calidad desde términos genéricos.",
    approach:
      "Keywords de intención, extensiones alineadas y landings con prueba social y FAQs orientadas a objeciones.",
    outcome: "+48 % MQLs con el mismo presupuesto mensual.",
  },
  {
    title: "SaaS B2B",
    industry: "Suscripciones",
    stack: ["Meta", "Search", "GA4"],
    challenge: "CAC crecía al subir inversión en frío.",
    approach:
      "Eventos de valor en embudo, exclusiones por etapa y mensajes distintos para TOF vs BOF.",
    outcome: "CAC estable al duplicar inversión en 6 meses.",
  },
];

export default function CasosPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <p className="text-sm font-medium text-primary">Casos</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Trabajo reciente
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Los números dependen del sector, estacionalidad y producto. Estos
          resúmenes muestran el tipo de problemas que resolvemos; en reunión
          compartimos metodología en detalle.
        </p>
      </Section>
      <Section className="pt-0">
        <ul className="flex flex-col gap-6">
          {cases.map((c) => (
            <li key={c.title}>
              <Card>
                <CardHeader>
                  <div className="flex flex-wrap gap-2">
                    <Badge>{c.industry}</Badge>
                    {c.stack.map((t) => (
                      <Badge key={t} variant="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="text-xl">{c.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-foreground">Reto</p>
                    <p className="text-muted-foreground">{c.challenge}</p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Enfoque</p>
                    <p className="text-muted-foreground">{c.approach}</p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Resultado</p>
                    <CardDescription className="text-base font-medium text-foreground">
                      {c.outcome}
                    </CardDescription>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link href="/contacto" className={cn(buttonVariants({ size: "lg" }))}>
            Proponer un caso parecido
          </Link>
        </div>
      </Section>
    </>
  );
}
