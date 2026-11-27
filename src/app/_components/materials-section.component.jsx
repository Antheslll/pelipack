import { materialsSection } from "../_data/materials.data";
import { MaterialCarousel } from "./material-carousel.component";
import { SectionHeader } from "@/components/section-header.component";

export function MaterialsSection() {
  return (
    <section id="material" className="overflow-hidden py-16 lg:pb-[108px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader content={materialsSection} />
      </div>
      <MaterialCarousel />
    </section>
  );
}
