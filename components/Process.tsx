import FadeUp from "./FadeUp";

const steps = [
  {
    number: "01",
    name: "Consultation",
    description: "Free site visit and consultation across Blackburn and Lancashire.",
  },
  {
    number: "02",
    name: "Detailed Quote",
    description: "Written, itemised quote with no surprises and a clear timeline.",
  },
  {
    number: "03",
    name: "Build Phase",
    description: "Daily progress updates, single point of contact, clean and respectful site management.",
  },
  {
    number: "04",
    name: "Handover",
    description: "Final snagging, certificates and a 12-month workmanship guarantee.",
  },
];

export default function Process() {
  return (
    <section className="py-24 lg:py-32 px-6 border-y border-[#E5E1DA] bg-[#F7F5F1]">
      <div className="max-w-7xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-4">
          How We Work
        </p>
        <FadeUp>
          <h2 className="font-display text-[40px] lg:text-[48px] font-normal tracking-[-0.02em] text-ink mb-16">
            Four steps from first call to keys in hand.
          </h2>
        </FadeUp>

        {/* Desktop: horizontal layout */}
        <div className="relative hidden lg:grid grid-cols-4 gap-0">
          {/* Connector lines */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-px bg-[#E5E1DA] z-0" />

          {steps.map((step, i) => (
            <div key={step.number} className="relative z-10 px-6 first:pl-0 last:pr-0">
              <div className="relative mb-6">
                {/* Large watermark numeral */}
                <span className="font-display text-[100px] font-normal text-clay/20 leading-none select-none absolute -top-4 -left-2">
                  {step.number}
                </span>
                {/* Circle connector */}
                <div className="relative z-10 w-4 h-4 rounded-full bg-clay mt-0 ml-0" />
              </div>
              <h3 className="font-display text-[22px] font-normal text-ink mb-3 mt-2">
                {step.name}
              </h3>
              <p className="font-body text-[15px] text-muted leading-[1.6]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: stacked */}
        <div className="flex flex-col gap-10 lg:hidden">
          {steps.map((step) => (
            <div key={step.number} className="relative pl-16">
              <span className="font-display text-[80px] font-normal text-clay/20 leading-none absolute -top-2 -left-2 select-none">
                {step.number}
              </span>
              <div className="relative z-10 pt-2">
                <h3 className="font-display text-[22px] font-normal text-ink mb-2">
                  {step.name}
                </h3>
                <p className="font-body text-[15px] text-muted leading-[1.6]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
