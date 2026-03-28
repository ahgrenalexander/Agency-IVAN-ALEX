"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export function ChannelTabs() {
  return (
    <Tabs defaultValue="meta" className="mt-10 w-full max-w-3xl">
      <TabsList variant="line" className="w-full justify-start sm:w-auto">
        <TabsTrigger value="meta">Meta Ads</TabsTrigger>
        <TabsTrigger value="google">Google Ads</TabsTrigger>
        <TabsTrigger value="both">Together</TabsTrigger>
      </TabsList>
      <TabsContent
        value="meta"
        className="mt-6 text-sm leading-relaxed text-muted-foreground"
      >
        <p>
          Best when you need scalable creative testing, social proof, and
          mid-funnel nurture. Strong for lifestyle, DTC, and app installs when
          tracking is solid (CAPI / AEM, consent-aware setups).
        </p>
      </TabsContent>
      <TabsContent value="google" className="mt-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          Best when demand already exists: high-intent search, shopping feeds,
          and Performance Max with tight guardrails. Ideal for lead gen with
          clear service lines and for e-commerce with healthy margins.
        </p>
      </TabsContent>
      <TabsContent value="both" className="mt-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          Most brands win with a deliberate split: Google captures intent while
          Meta builds demand and retargets qualified visitors. We align
          budgets, audiences, and messaging so channels don&apos;t compete
          against each other.
        </p>
      </TabsContent>
    </Tabs>
  );
}
