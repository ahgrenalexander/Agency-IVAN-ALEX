import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { Section } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Solicita un diagnóstico o cuéntanos tu proyecto en Meta Ads y Google Ads.",
};

export default function ContactoPage() {
  return (
    <Section className="pt-12 pb-20 sm:pt-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_min(28rem,100%)] lg:items-start">
        <div>
          <p className="text-sm font-medium text-primary">Contacto</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            Hablemos de tus campañas
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Cuéntanos objetivo, mercados y presupuesto aproximado. Respondemos
            en menos de un día laborable. También puedes escribir a{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            .
          </p>
          <div className="mt-8 rounded-xl border border-dashed border-border bg-muted/30 p-5 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Videollamada</p>
            <p className="mt-1">
              Añade aquí tu enlace de Cal.com / Calendly cuando lo tengas (por
              ejemplo como botón secundario bajo el formulario).
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 ring-1 ring-foreground/10 sm:p-8">
          <h2 className="text-lg font-semibold">Enviar mensaje</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Los datos se usan solo para responder a tu consulta (ver política
            de privacidad).
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
