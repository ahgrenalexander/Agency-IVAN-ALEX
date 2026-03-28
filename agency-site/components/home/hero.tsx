import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const clients = [
  { label: "Balearic Blue", className: "font-semibold tracking-tight" },
  {
    label: "formify",
    className: "normal-case font-medium italic",
  },
  {
    label: "Yacht Rentals Mallorca",
    className: "text-[0.65rem] font-semibold sm:text-xs",
  },
  {
    label: "Azul Catamaran",
    className: "text-[0.65rem] font-semibold sm:text-xs",
  },
  {
    label: "Azul Privé",
    className: "normal-case font-serif text-sm font-normal tracking-wide",
  },
  {
    label: "Isle of Mallorca",
    className: "text-[0.65rem] font-semibold sm:text-xs",
  },
] as const;

const ctaClassName = cn(
  "h-11 rounded-xl bg-emerald-500 px-8 text-base font-medium text-white shadow-none",
  "hover:bg-emerald-600 focus-visible:ring-emerald-500/30"
);

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-6xl flex-col px-4 sm:min-h-[calc(100vh-4rem)] sm:px-6">
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-20 md:py-24">
          <h1 className="max-w-4xl text-balance font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl lg:text-7xl">
            Become the Business AI Recommends.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-neutral-600 sm:text-lg">
            Customers are starting to ask AI instead of Google. We help your
            company get mentioned and recommended in AI search.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/contacto" />}
            size="lg"
            className={ctaClassName}
          >
            Start Growing
          </Button>
        </div>

        <div className="border-t border-neutral-950 bg-black py-10 sm:py-12">
          <p className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-white/90 sm:text-xs">
            Currently working with
          </p>
          <ul className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-5 px-2 sm:gap-x-8 md:justify-between md:gap-x-4">
            {clients.map((c) => (
              <li
                key={c.label}
                className={cn(
                  "text-center text-sm text-white/95 uppercase",
                  c.className
                )}
              >
                {c.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
