import type { Metadata } from "next";
import Link from "next/link";
import {
  BarChart3Icon,
  ImageIcon,
  MegaphoneIcon,
  SearchIcon,
} from "lucide-react";

import { Section } from "@/components/site/section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Meta Ads, Google Ads, creatividad, landings y analítica para escalar tu negocio con paid media.",
};

const services = [
  {
    title: "Meta Ads (Facebook e Instagram)",
    href: "/servicios/meta-ads",
    description:
      "Embudos completos: cold traffic, retargeting, catálogo, Advantage+ y pruebas de creatividad con ritmo.",
    icon: MegaphoneIcon,
  },
  {
    title: "Google Ads",
    href: "/servicios/google-ads",
    description:
      "Search, PMax, Shopping y YouTube con estructuras que escalan y control de intención.",
    icon: SearchIcon,
  },
  {
    title: "Creatividad & landings",
    href: "/contacto",
    description:
      "Guiones, hooks, estáticos y vídeo corto; landings alineadas con el mensaje del anuncio.",
    icon: ImageIcon,
  },
  {
    title: "Analítica & atribución",
    href: "/contacto",
    description:
      "GA4, eventos, APIs de conversión e informes que conectan plataformas con tu P&L.",
    icon: BarChart3Icon,
  },
];

export default function ServiciosPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <p className="text-sm font-medium text-primary">Servicios</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Paid media con criterio comercial
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Cubrimos el ciclo completo: estrategia de canales, ejecución diaria,
          creatividad y medición. Así reduces proveedores sueltos y aceleras el
          aprendizaje.
        </p>
      </Section>
      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <Link key={s.title} href={s.href}>
              <Card className="h-full transition-colors hover:bg-muted/40">
                <CardHeader>
                  <s.icon
                    className="size-8 text-primary"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <CardTitle className="text-xl">{s.title}</CardTitle>
                  <CardDescription className="text-pretty text-base">
                    {s.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/contacto" className={cn(buttonVariants({ size: "lg" }))}>
            Cuéntanos tu proyecto
          </Link>
        </div>
      </Section>
    </>
  );
}
