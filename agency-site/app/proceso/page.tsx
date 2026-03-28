import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/site/section";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Proceso",
  description:
    "Cómo arrancamos un proyecto de Meta Ads y Google Ads: diagnóstico, lanzamiento y optimización.",
};

const phases = [
  {
    title: "1. Diagnóstico (semana 1–2)",
    items: [
      "Accesos a Meta Business Suite, Google Ads, GA4 y, si aplica, CRM.",
      "Auditoría de estructura, creatividades, públicos y conversiones.",
      "Informe con prioridades: quick wins vs. proyectos de fondo.",
    ],
  },
  {
    title: "2. Plan y lanzamiento (semanas 2–4)",
    items: [
      "Hoja de ruta de campañas y experimentos iniciales.",
      "Naming, UTM y documentación para que el equipo interno siga el hilo.",
      "Puesta en marcha con revisión diaria las primeras dos semanas.",
    ],
  },
  {
    title: "3. Optimización continua",
    items: [
      "Ritmo semanal: creatividades, audiencias, puja y presupuestos.",
      "Reunión de resultados con narrativa, no solo métricas sueltas.",
      "Roadmap trimestral alineado con tu calendario comercial.",
    ],
  },
];

export default function ProcesoPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <p className="text-sm font-medium text-primary">Proceso</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Transparencia de principio a fin
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Sabes qué estamos haciendo, por qué lo hacemos y cuándo esperar el
          siguiente hito. Sin cajas negras.
        </p>
      </Section>
      <Section className="pt-0">
        <ol className="space-y-10">
          {phases.map((phase) => (
            <li key={phase.title}>
              <h2 className="text-xl font-semibold">{phase.title}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground sm:text-base">
                {phase.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <Link href="/contacto" className={cn(buttonVariants({ size: "lg" }))}>
            Empezar diagnóstico
          </Link>
        </div>
      </Section>
    </>
  );
}
