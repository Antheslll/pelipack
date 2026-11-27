import { workflow } from "../_data/workflow.data";
import { Eyebrow } from "@/components/eyebrow.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

export function WorkflowSection() {
  return (
    <section id="alur" className="py-16 lg:pb-[120px] lg:pt-[110px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[540fr_600fr] lg:gap-x-[60px]">
        <div className="relative aspect-[540/790] w-full max-w-[540px] overflow-hidden rounded-[20px] max-lg:mx-auto">
          <ImagePlaceholder image={workflow.image} sizes="(min-width: 1024px) 540px, 100vw" />
          <p className="absolute bottom-[26px] left-[26px] w-[300px] max-w-[calc(100%-3rem)] rounded-2xl bg-white/95 px-6 py-[26px] shadow-float">
            <span className="block text-[34px] font-bold leading-[44px] text-brand">
              {workflow.imageCard.title}
            </span>
            <span className="block text-sm font-bold text-copy">{workflow.imageCard.caption}</span>
          </p>
        </div>

        <div className="lg:pt-2.5">
          <Eyebrow>{workflow.eyebrow}</Eyebrow>
          <h2 className="mt-[22px] text-3xl font-bold leading-tight sm:text-4xl lg:text-[32px] xl:text-[42px] xl:leading-[52px] xl:tracking-[-0.2px] xl:[&>span]:whitespace-nowrap">
            <TitleLines lines={workflow.title} />
          </h2>
          <div className="mt-2 text-base leading-[27px] text-copy max-xl:mt-4">
            {workflow.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol className="mt-8">
            {workflow.steps.map((step, index) => {
              const isFirst = index === 0;
              const isLast = index === workflow.steps.length - 1;

              return (
                <li key={step.number} className="relative flex min-h-[82px] gap-[22px]">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-[19px] top-10 border-l-2 ${isFirst ? "border-brand" : "border-dashed border-line"}`}
                    />
                  )}
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-brand text-[13px] font-bold ${isFirst ? "bg-brand text-white" : "text-brand"}`}
                  >
                    {step.number}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-lg font-bold leading-6">{step.title}</h3>
                    <p className="mt-1 text-sm leading-[22px] text-copy">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
