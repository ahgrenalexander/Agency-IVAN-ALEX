import Link from "next/link";

import { Section } from "@/components/site/section";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export function CtaBand() {
  return (
    <Section className="pb-24">
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-primary px-6 py-14 text-primary-foreground shadow-lg sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,oklch(1_0_0/0.15),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            Ready to tighten your paid programme?
          </h2>
          <p className="mt-3 text-sm text-primary-foreground/85 sm:text-base">
            Tell us what you’re running today — we’ll come back with a concise
            review and next steps.
          </p>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "mt-8 inline-flex h-10 items-center rounded-full px-8"
            )}
          >
            Talk to the team
          </Link>
        </div>
      </div>
    </Section>
  );
}
