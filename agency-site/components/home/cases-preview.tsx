import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section, SectionIntro } from "@/components/site/section";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

const cases = [
  {
    title: "Fashion e-commerce",
    tags: ["Meta", "Google", "PMax"],
    result: "−32% CPA with stable purchase volume",
    summary:
      "Funnel rebuild, feed hygiene, and weekly UGC-style creative tests.",
  },
  {
    title: "B2B services (leads)",
    tags: ["Google Search", "Landing tests"],
    result: "+48% MQLs on the same monthly budget",
    summary:
      "Intent-led keywords, disciplined negatives, and LP proof stacked above the fold.",
  },
  {
    title: "Mid-market SaaS",
    tags: ["Meta", "Search"],
    result: "Held CAC while doubling spend over 6 months",
    summary:
      "Value-based events, stage-specific messaging, and budget guardrails by cohort.",
  },
];

export function CasesPreview() {
  return (
    <Section className="bg-muted/20">
      <SectionIntro
        eyebrow="Outcomes"
        title="Results with context"
        description="Every account is different. These snapshots illustrate the problems we like to solve — on a call we walk through methodology and verified numbers."
        action={
          <Link href="/work" className={cn(buttonVariants(), "rounded-full")}>
            View work
          </Link>
        }
      />
      <ul className="mt-12 grid gap-4 lg:grid-cols-3">
        {cases.map((c) => (
          <li key={c.title}>
            <Card className="h-full">
              <CardHeader>
                <div className="flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="text-lg">{c.title}</CardTitle>
                <CardDescription className="text-foreground font-medium">
                  {c.result}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{c.summary}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
