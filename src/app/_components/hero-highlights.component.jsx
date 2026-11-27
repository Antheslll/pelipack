import { hero } from "../_data/hero.data";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";

/** Tiga kartu ringkasan di bagian bawah hero. */
export function HeroHighlights() {
  const { specificationCard, materialCard, processCard } = hero;
  const [activeStep, nextStep, lastStep] = processCard.steps;

  return (
    <div className="container-page relative z-10 mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-[300fr_400fr_460fr]">
      <article className="relative min-h-[182px] rounded-[18px] bg-linear-to-tr from-navy from-45% to-[#165984] px-7 pb-3 pt-[30px] text-white">
        <Icon name="ruler" className="absolute right-7 top-7 size-6 text-brand-light" />
        <p className="text-sm font-bold text-brand-light">{specificationCard.number}</p>
        <h2 className="mt-3.5 text-3xl font-bold leading-9">{specificationCard.title}</h2>
        <p className="text-base font-bold leading-6">{specificationCard.subtitle}</p>
        <p className="mt-2.5 flex gap-2 text-[13px] leading-[18px] text-white/70">
          <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-light" />
          {specificationCard.description}
        </p>
      </article>

      <article className="relative min-h-[182px] rounded-[18px] bg-white px-7 pb-[22px] pt-[30px] shadow-float">
        <Icon name="layers" className="absolute right-7 top-7 size-6 text-brand" />
        <p className="text-sm font-bold text-brand">{materialCard.number}</p>
        <h2 className="mt-2 text-xl font-bold leading-7">{materialCard.title}</h2>
        <p className="text-[13px] leading-5 text-copy">{materialCard.description}</p>
        <ul className="mt-[22px] flex flex-wrap gap-[7px] lg:-mr-5">
          {materialCard.options.map((option, index) => (
            <li
              key={option}
              className={`flex h-8 items-center rounded-full border px-3 text-[13px] font-bold xl:px-[13px] ${index === 0 ? "border-brand bg-brand text-white" : "border-border"}`}
            >
              {option}
            </li>
          ))}
        </ul>
      </article>

      <article className="min-h-[182px] rounded-[18px] bg-white px-7 pb-[22px] pt-[30px] shadow-float md:col-span-2 lg:col-span-1">
        <div className="flex items-center gap-5">
          <p className="text-sm font-bold text-brand">{processCard.number}</p>
          <h2 className="text-[13px] font-bold">{processCard.title}</h2>
        </div>
        <ol className="mt-[17px] flex items-center gap-2 text-[15px] font-bold lg:text-sm xl:text-[15px]">
          <li className="text-brand">{activeStep}</li>
          <li aria-hidden="true" className="relative h-0.5 min-w-3 max-w-12 flex-1 bg-brand">
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-brand" />
          </li>
          <li className="text-copy">{nextStep}</li>
          <li aria-hidden="true" className="relative h-0.5 min-w-3 max-w-12 flex-1 bg-line">
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-border" />
          </li>
          <li className="text-border">{lastStep}</li>
        </ol>
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <p className="mt-3 max-w-[190px] text-sm leading-[22px] text-copy">
            {processCard.description}
          </p>
          <div className="relative h-16 w-[136px] shrink-0 overflow-hidden rounded-lg">
            <ImagePlaceholder image={processCard.image} sizes="136px" isLabelHidden />
          </div>
        </div>
      </article>
    </div>
  );
}
