import { useState } from "react";
import { ComponentRangeCard } from "./ui/range-selection-slider";

export default function LiquidityPools() {
  const [selectedRange, setSelectedRange] = useState<[number, number] | null>(null);

  return (
    <section
      id="liquidity-pools"
      className="relative w-full min-h-screen bg-black overflow-hidden px-5 md:px-[35px] py-16 md:py-24"
      aria-label="Research Domains"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute left-[12.6%] top-0 h-full w-px bg-white/[0.04]" />
        <div className="absolute left-[37.5%] top-0 h-full w-px bg-white/[0.04]" />
        <div className="absolute left-[61.9%] top-0 h-full w-px bg-white/[0.04]" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <span className="font-manrope text-[#AFDDFF] text-[13px] leading-[15.6px]">[ RESEARCH_DOMAINS ]</span>
          <h2 className="font-graphik text-white text-[32px] sm:text-[44px] md:text-[52px] leading-[1.05] mt-4 max-w-[480px]">
            Manage your research resources.
          </h2>
          <p className="font-manrope text-white/60 text-[14px] leading-[22px] mt-5 max-w-[420px]">
            Expand a domain to view available components, check lab status, or request hardware. Your resources stay mapped to the R&D ecosystem you already use for mentorship and projects.
          </p>
          {selectedRange && <p className="mt-4 font-manrope text-[13px] text-[#AFDDFF]">Range saved: {selectedRange[0]}–{selectedRange[1]} components</p>}
          <a
            href="/component-management.html#inventory"
            className="inline-flex mt-8 bg-[#AFDDFF] px-5 py-3 font-manrope text-black text-[13px] uppercase tracking-wide hover:bg-[#c8e8ff] transition-colors"
          >
            Open component inventory
          </a>
        </div>
        <ComponentRangeCard onApply={setSelectedRange} onCancel={() => setSelectedRange(null)} />
      </div>
    </section>
  );
}
