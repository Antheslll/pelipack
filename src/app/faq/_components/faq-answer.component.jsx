import { Icon } from "@/components/icon.component";

/** blocks: [{ type: "text", value } | { type: "checklist", items }] */
export function FaqAnswer({ blocks }) {
  return (
    <div className="max-w-[640px] space-y-3 text-base leading-[27px] text-copy">
      {blocks.map((block) =>
        block.type === "checklist" ? (
          <ul key={block.items.join()} className="grid gap-x-4 gap-y-2.5 pb-2 sm:grid-cols-[280px_1fr]">
            {block.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[15px] font-bold leading-6 text-ink">
                <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-white text-brand">
                  <Icon name="check" className="size-3 [stroke-width:3.5]" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p key={block.value}>{block.value}</p>
        ),
      )}
    </div>
  );
}
