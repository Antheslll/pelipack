import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";

import { finishingComparison, finishingTypes } from "../_data/finishing-page.data";

// Di HP karakteristik turun ke bawah nama; mulai md menjadi kolom ketiga.
const ROW_CLASSES =
  "grid grid-cols-[32px_1fr] items-center gap-x-4 px-4 sm:px-8 md:grid-cols-[48px_minmax(0,408px)_1fr]";

export function FinishingComparison() {
  const { columns } = finishingComparison;

  return (
    <section className="bg-surface py-16 lg:pb-[126px] lg:pt-[100px]">
      <div className="container-page">
        <SectionHeader content={finishingComparison} />

        <div className="mt-12 overflow-hidden rounded-2xl border border-line">
          <div
            aria-hidden="true"
            className={`${ROW_CLASSES} h-14 text-[11px] font-bold uppercase text-muted`}
          >
            <span>{columns.number}</span>
            <span>{columns.name}</span>
            <span className="hidden md:block">{columns.characteristic}</span>
          </div>
          <ol className="divide-y divide-line border-t border-line bg-white">
            {finishingTypes.map((type) => (
              <li key={type.id} className={`${ROW_CLASSES} min-h-18 py-4`}>
                <span className="text-[13px] font-bold text-brand">{type.number}</span>
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="relative h-16 w-[92px] shrink-0 overflow-hidden rounded-lg">
                    <ImagePlaceholder image={type.image} sizes="92px" isLabelHidden />
                  </span>
                  <span className="text-base font-bold sm:text-[17px]">{type.name}</span>
                </div>
                <p className="col-start-2 mt-2 text-[15px] leading-6 text-copy md:col-start-3 md:mt-0">
                  {type.characteristic}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
