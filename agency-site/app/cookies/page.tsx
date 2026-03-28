import type { Metadata } from "next";

import { Section } from "@/components/site/section";

export const metadata: Metadata = {
  title: "Política de cookies",
};

export default function CookiesPage() {
  return (
    <Section className="pt-12 pb-20 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Política de cookies
      </h1>
      <div className="mt-8 max-w-2xl space-y-4 text-sm text-muted-foreground">
        <p>
          Este sitio puede utilizar cookies técnicas necesarias para su
          funcionamiento y, previo consentimiento conforme a la normativa
          aplicable, cookies analíticas o de publicidad (por ejemplo Meta Pixel
          o Google Ads).
        </p>
        <p className="mt-4">
          Debes implementar un banner o gestor de consentimiento que bloquee
          cookies no esenciales hasta que el usuario acepte, documentar las
          cookies concretas que usas y enlazar desde el pie de página.
        </p>
        <p className="mt-4">
          Sustituye este texto por tu política definitiva tras revisión legal y
          técnica.
        </p>
      </div>
    </Section>
  );
}
