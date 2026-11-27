import { Icon } from "@/components/icon.component";

export function FormSuccess({ content }) {
  return (
    <div className="mt-6 flex min-h-[112px] items-center gap-5 rounded-2xl bg-brand-tint px-[26px] py-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
        <Icon name="check" className="size-5 [stroke-width:3]" />
      </span>
      <div>
        <p className="text-base font-bold">{content.title}</p>
        <p className="mt-0.5 text-sm leading-[21px] text-copy">{content.description}</p>
      </div>
    </div>
  );
}
