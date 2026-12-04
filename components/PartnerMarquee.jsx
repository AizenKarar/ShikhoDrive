"use client";

const TARGET_PARTNERS = [
  { name: "BUET Robotics Club", tag: "Target Campus Pilot" },
  { name: "Dhaka University CSE", tag: "Curriculum Outreach" },
  { name: "SUST AI & Data Club", tag: "Workshop Partner" },
  { name: "CUET IEEE Student Branch", tag: "Hardware & ML" },
  { name: "RUET Automation Society", tag: "WorkLab Track" },
  { name: "NSU ACM Student Chapter", tag: "Campus Challenge" },
  { name: "BRACU Robotics Club", tag: "Smart Car Pilot" },
  { name: "IUT Computer Society", tag: "Applied ML Cohort" },
  { name: "KUET Mechatronics", tag: "Edge Inference" },
  { name: "Dhaka Robotics Hub", tag: "BOM Supplier Concept" },
];

export default function PartnerMarquee() {
  const items = [...TARGET_PARTNERS, ...TARGET_PARTNERS];

  return (
    <section
      aria-label="Target university and ecosystem partners"
      className="border-t border-zinc-200 bg-white py-12 overflow-hidden"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">
          Target Campus Clusters &amp; Ecosystem Outreach (Pilot Roadmap)
        </span>
        <span className="text-xs text-zinc-400">
          Hover to pause • Target pilot institutions &amp; student clubs
        </span>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Subtle edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10"
        />

        <div className="animate-marquee flex items-center gap-4">
          {items.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="shrink-0 flex items-center gap-3 px-6 py-3.5 rounded-2xl border border-zinc-200 bg-[#FAFAFA] hover:border-[#09090B] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#299DCC]" aria-hidden="true" />
              <span className="font-display font-bold text-sm sm:text-base text-[#09090B] whitespace-nowrap">
                {partner.name}
              </span>
              <span className="text-[11px] font-mono text-zinc-500 whitespace-nowrap">
                / {partner.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
