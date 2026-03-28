import type { Metadata } from "next";

import { Section } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal",
};

export default function AvisoLegalPage() {
  return (
    <Section className="pt-12 pb-20 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Aviso legal
      </h1>
      <div className="mt-8 max-w-2xl space-y-4 text-sm text-muted-foreground">
        <p>
          En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de
          Servicios de la Sociedad de la Información y de Comercio Electrónico,
          se informa de los datos identificativos del titular del sitio web{" "}
          <strong className="text-foreground">{site.name}</strong>.
        </p>
        <p className="mt-4">
          <strong className="text-foreground">Titular:</strong> [Razón social
          completa]
          <br />
          <strong className="text-foreground">NIF/CIF:</strong> [Número]
          <br />
          <strong className="text-foreground">Domicilio:</strong> [Dirección,
          CP, ciudad, España]
          <br />
          <strong className="text-foreground">Email:</strong>{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </p>
        <p className="mt-4">
          El acceso y uso del sitio web atribuye la condición de usuario e
          implica la aceptación de este aviso. Los contenidos tienen carácter
          meramente informativo. Sustituye los apartados entre corchetes por los
          datos reales de tu entidad y revisa el texto con asesoría legal.
        </p>
      </div>
    </Section>
  );
}
