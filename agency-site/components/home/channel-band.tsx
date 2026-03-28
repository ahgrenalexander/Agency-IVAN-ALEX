import { ChannelTabs } from "@/components/home/channel-tabs";
import { Section, SectionIntro } from "@/components/site/section";

export function ChannelBand() {
  return (
    <div className="border-y border-border/80 bg-muted/30 grid-floor">
      <Section className="py-16 sm:py-20">
        <SectionIntro
          eyebrow="Channel strategy"
          title="Where we lean — and why it matters"
          description="Choosing the right mix early saves months of expensive tests. Here’s how we think about each ecosystem."
        />
        <ChannelTabs />
      </Section>
    </div>
  );
}
