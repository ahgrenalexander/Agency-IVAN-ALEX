import Link from "next/link";
import { ClipboardListIcon, RocketIcon, TestTube2Icon } from "lucide-react";

import { Section, SectionIntro } from "@/components/site/section";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

const steps = [
  {
    step: "01",
    title: "Discovery & audit",
    body: "Account, tracking, creative, and competitive review. A clear priority list within the first two weeks.",
    icon: ClipboardListIcon,
  },
  {
    step: "02",
    title: "Launch blueprint",
    body: "Clean structures, experiment backlog, and naming/UTM standards your team can maintain.",
    icon: RocketIcon,
  },
  {
    step: "03",
    title: "Optimise continuously",
    body: "Weekly creative and audience iterations; monthly narrative for stakeholders.",
    icon: TestTube2Icon,
  },
];

export function ProcessPreview() {
  return (
    <Section>
      <SectionIntro
        eyebrow="How we work"
        title="Structured from day zero"
        description="You always know what shipped, what’s next, and how we’re measuring success."
        action={
          <Link
            href="/process"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-full"
            )}
          >
            See full process
          </Link>
        }
      />
      <ol className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {steps.map((s) => (
          <li key={s.step} className="relative">
            <div className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background shadow-sm">
                <s.icon
                  className="size-4 text-primary"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>
              <div>
                <p className="text-xs font-bold text-primary">{s.step}</p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
