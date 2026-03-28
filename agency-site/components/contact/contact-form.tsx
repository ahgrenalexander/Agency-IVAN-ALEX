"use client";

import { useActionState } from "react";

import { submitContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initial: ContactState = {};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initial
  );

  if (state.ok) {
    return (
      <div
        className="rounded-xl border border-border bg-card p-6 text-sm text-card-foreground ring-1 ring-foreground/10"
        role="status"
      >
        <p className="font-medium">Gracias — hemos recibido tu mensaje.</p>
        <p className="mt-2 text-muted-foreground">
          Te responderemos en menos de un día laborable.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre</Label>
          <Input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Empresa (opcional)</Label>
          <Input id="company" name="company" autoComplete="organization" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Teléfono (opcional)</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="budget">Inversión mensual aproximada en media</Label>
        <select
          id="budget"
          name="budget"
          className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
        >
          <option value="">Prefiero no decirlo</option>
          <option value="under-2k">Menos de 2.000 €</option>
          <option value="2k-5k">2.000 – 5.000 €</option>
          <option value="5k-15k">5.000 – 15.000 €</option>
          <option value="15k-plus">Más de 15.000 €</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">¿En qué podemos ayudarte?</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Objetivo, mercados, canales actuales, retos…"
          className="min-h-[120px] resize-y"
        />
      </div>

      {state.error ? (
        <p className="text-sm text-destructive" role="alert">
          {state.error}
        </p>
      ) : null}

      <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
        {isPending ? "Enviando…" : "Enviar mensaje"}
      </Button>
    </form>
  );
}
