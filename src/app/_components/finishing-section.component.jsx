import { finishingSection } from "../_data/finishing.data";
import { FinishingShowcase } from "./finishing-showcase.component";
import { SectionHeader } from "@/components/section-header.component";

export function FinishingSection() {
  return (
    <section
      id="finishing"
      className="bg-navy bg-[radial-gradient(ellipse_700px_460px_at_92%_0%,#164f73,transparent)] py-16 lg:pb-[104px] lg:pt-[98px]"
    >
      <div className="container-page">
        <SectionHeader content={finishingSection} tone="dark" />
        <FinishingShowcase />
      </div>
    </section>
  );
}
