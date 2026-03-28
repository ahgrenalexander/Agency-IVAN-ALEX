import { CasesPreview } from "@/components/home/cases-preview";
import { ChannelBand } from "@/components/home/channel-band";
import { CtaBand } from "@/components/home/cta-band";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { ProcessPreview } from "@/components/home/process-preview";
import { ProofStrip } from "@/components/home/proof-strip";
import { ServicesPreview } from "@/components/home/services-preview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <ServicesPreview />
      <ChannelBand />
      <CasesPreview />
      <ProcessPreview />
      <FaqSection />
      <CtaBand />
    </>
  );
}
