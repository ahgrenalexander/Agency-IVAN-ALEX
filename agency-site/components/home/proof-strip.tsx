import { Section } from "@/components/site/section";

const metrics = [
  { k: "Operating model", v: "Meta + Google + creative in one squad" },
  { k: "North star", v: "CPA, ROAS, pipeline — not impressions" },
  { k: "Cadence", v: "Weekly optimisations, monthly leadership readouts" },
];

export function ProofStrip() {
  return (
    <Section className="border-y border-border/70 py-10 sm:py-12">
      <div className="grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border/80">
        {metrics.map((m) => (
          <div
            key={m.k}
            className="sm:px-8 first:sm:pl-0 last:sm:pr-0 sm:text-center"
          >
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              {m.k}
            </p>
            <p className="mt-1.5 text-sm font-medium leading-snug sm:text-base">
              {m.v}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
