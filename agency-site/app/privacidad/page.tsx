import type { Metadata } from "next";

import { Section } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
};

export default function PrivacidadPage() {
  return (
    <Section className="pt-12 pb-20 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Política de privacidad
      </h1>
      <div className="mt-8 max-w-2xl space-y-4 text-sm text-muted-foreground">
        <p>
          <strong className="text-foreground">Responsable:</strong> [Razón
          social], NIF [·], dirección [·]. Contacto:{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
          .
        </p>
        <p className="mt-4">
          <strong className="text-foreground">Finalidad.</strong> Los datos que
          envías por el formulario de contacto se utilizan para gestionar tu
          solicitud y, en su caso, mantener comunicaciones comerciales previas
          si resultan de interés mutuo, sobre la base del interés legítimo o de
          la ejecución de medidas precontractuales (art. 6 RGPD).
        </p>
        <p className="mt-4">
          <strong className="text-foreground">Conservación.</strong> Mientras
          sea necesario para atender la consulta y el tiempo adicional que
          imponga la normativa aplicable.
        </p>
        <p className="mt-4">
          <strong className="text-foreground">Destinatarios.</strong> No se
          ceden datos a terceros salvo obligación legal. Si utilizas proveedores
          (p. ej. alojamiento o email), deberás reflejarlos y su encargo de
          tratamiento.
        </p>
        <p className="mt-4">
          <strong className="text-foreground">Derechos.</strong> Acceso,
          rectificación, supresión, oposición, limitación y portabilidad
          escribiendo a la dirección indicada. Puedes reclamar ante la AEPD (
          <a
            href="https://www.aepd.es"
            className="text-primary underline-offset-4 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            www.aepd.es
          </a>
          ).
        </p>
        <p className="mt-4 text-xs">
          Texto orientativo no exhaustivo. Adáptalo a tu tratamiento real (cookies,
          newsletters, CRM, píxeles, etc.) con asesoría legal.
        </p>
      </div>
    </Section>
  );
}
