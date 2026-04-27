import FadeUp from "./FadeUp";

const areas = [
  "Blackburn",
  "Darwen",
  "Accrington",
  "Burnley",
  "Clitheroe",
  "Ribble Valley",
  "Whalley",
  "Great Harwood",
  "Rishton",
  "Ramsbottom",
];

export default function ServiceArea() {
  return (
    <section className="py-24 lg:py-32 px-6 bg-[#F7F5F1] border-t border-[#E5E1DA]">
      <div className="max-w-7xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-4">
          Service Area
        </p>
        <FadeUp>
          <h2 className="font-display text-[40px] lg:text-[48px] font-normal tracking-[-0.02em] text-ink mb-8">
            Working across Lancashire from our Blackburn yard.
          </h2>
        </FadeUp>

        {/* Area pills */}
        <div className="flex flex-wrap gap-3 mb-14">
          {areas.map((area) => (
            <span
              key={area}
              className="font-body text-[14px] border border-[#E5E1DA] rounded-full px-4 py-1.5 text-muted cursor-default hover:text-clay hover:border-clay transition-colors duration-200"
            >
              {area}
            </span>
          ))}
        </div>

        {/* Map */}
        <div className="w-full overflow-hidden border border-[#E5E1DA]">
          <iframe
            src="https://maps.google.com/maps?q=3+Canterbury+St,+Blackburn+BB2+2HP&output=embed"
            width="100%"
            height="400"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            title="Nagi Builders LTD — 3 Canterbury St, Blackburn BB2 2HP"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
