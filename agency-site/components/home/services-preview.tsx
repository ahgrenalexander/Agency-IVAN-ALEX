import Link from "next/link";
import {
  BarChart3Icon,
  ImageIcon,
  MegaphoneIcon,
  SearchIcon,
} from "lucide-react";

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

const items = [
  {
    title: "Meta Ads",
    description:
      "Prospecting, retargeting, catalog, and Advantage+ with disciplined creative testing and reliable signal (CAPI, consent-aware setups).",
    href: "/services/meta-ads",
    icon: MegaphoneIcon,
  },
  {
    title: "Google Ads",
    description:
      "Search, Performance Max, Shopping, and YouTube aligned to intent, margin, and feed health.",
    href: "/services/google-ads",
    icon: SearchIcon,
  },
  {
    title: "Creative & landing pages",
    description:
      "Angles, hooks, and weekly iterations. Pages designed to convert — not just match the deck.",
    href: "/services",
    icon: ImageIcon,
  },
  {
    title: "Analytics & attribution",
    description:
      "GA4, conversion APIs, and reporting that connects ad platforms to what leadership actually measures.",
    href: "/services",
    icon: BarChart3Icon,
  },
];

export function ServicesPreview() {
  return (
    <Section id="services">
      <SectionIntro
        eyebrow="Capabilities"
        title="Everything you expect from a serious paid team"
        description="One accountable squad across channels, creative, and measurement — fewer handoffs, faster learning loops."
        action={
          <Link
            href="/services"
            className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}
          >
            Full services overview
          </Link>
        }
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Link key={item.title} href={item.href} className="group">
            <Card className="h-full transition-shadow hover:shadow-md">
              <CardHeader>
                <item.icon
                  className="size-8 text-primary"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <CardTitle className="text-lg group-hover:underline group-hover:underline-offset-4">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-pretty">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 text-sm font-medium text-primary">
                Learn more →
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
