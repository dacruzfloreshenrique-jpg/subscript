export type AdPlacement = "top" | "between-sections" | "bottom";

interface AdSlotProps {
  placement: AdPlacement;
}

/**
 * Isolated, AdSense-ready ad slot.
 *
 * To connect Google AdSense later, render the `<ins class="adsbygoogle">`
 * tag inside this component — no restructuring needed. Slots are visually
 * neutral, clearly labeled, and never block the calculator or results.
 */
export default function AdSlot({ placement }: AdSlotProps) {
  return (
    <aside aria-label="Advertisement" data-ad-slot={placement} className="w-full">
      <div className="flex min-h-[96px] flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-white/[0.09] bg-pine-900/40 px-4 py-5 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-mist-600">
          Advertisement
        </span>
        <span className="text-[11px] text-mist-600">
          Ad slot · {placement} — clearly labeled, never intrusive
        </span>
      </div>
    </aside>
  );
}
