"use server";

import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";

export type ContactState = { ok?: boolean; error?: string };

const budgetValues = ["under-2k", "2k-5k", "5k-15k", "15k-plus"] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Nombre demasiado corto").max(120),
  email: z.string().trim().email("Email no válido"),
  company: z
    .string()
    .trim()
    .max(120)
    .transform((s) => s || undefined),
  phone: z
    .string()
    .trim()
    .max(40)
    .transform((s) => s || undefined),
  budget: z
    .string()
    .transform((s) => (s === "" ? undefined : s))
    .pipe(z.enum(budgetValues).optional()),
  message: z.string().trim().min(10, "Mensaje demasiado corto").max(4000),
});

export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const hp = formData.get("website");
  if (typeof hp === "string" && hp.trim() !== "") {
    return { ok: true };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") ?? "",
    phone: formData.get("phone") ?? "",
    budget: formData.get("budget") ?? "",
    message: formData.get("message"),
  };

  const parsed = schema.safeParse({
    name: typeof raw.name === "string" ? raw.name : "",
    email: typeof raw.email === "string" ? raw.email : "",
    company: typeof raw.company === "string" ? raw.company : "",
    phone: typeof raw.phone === "string" ? raw.phone : "",
    budget: typeof raw.budget === "string" ? raw.budget : "",
    message: typeof raw.message === "string" ? raw.message : "",
  });

  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors;
    const msg =
      Object.values(first).flat()[0] ?? "Revisa los campos del formulario.";
    return { error: msg };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return {
      error:
        "El envío no está configurado todavía. Añade las variables de Supabase o escríbenos por email.",
    };
  }

  const { error } = await supabase.from("contact_submissions").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    company: parsed.data.company ?? null,
    phone: parsed.data.phone ?? null,
    budget: parsed.data.budget ?? null,
    message: parsed.data.message,
  });

  if (error) {
    console.error("[contact]", error.message);
    return { error: "No se pudo enviar. Inténtalo de nuevo en unos minutos." };
  }

  return { ok: true };
}
