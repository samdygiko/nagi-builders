import FadeUp from "./FadeUp";

const testimonials = [
  {
    quote:
      "They finished our kitchen extension three days ahead of schedule and the lads cleaned up every single evening. Quote was spot on — not a penny more.",
    name: "Sarah",
    location: "Blackburn",
  },
  {
    quote:
      "Used Nagi Builders for a double dormer loft conversion. The single point of contact made everything simple. Kept me updated on WhatsApp daily. Would recommend without hesitation.",
    name: "Imran",
    location: "Darwen",
  },
  {
    quote:
      "Professional from first visit to final handover. They found a structural issue mid-job, told us straight away, gave us options and a revised quote that afternoon.",
    name: "Mark & Helen",
    location: "Wilpshire",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 px-6 bg-[#F7F5F1]">
      <div className="max-w-7xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-4">
          What Clients Say
        </p>
        <FadeUp>
          <h2 className="font-display text-[40px] lg:text-[48px] font-normal tracking-[-0.02em] text-ink mb-12">
            Word travels in Lancashire.
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white border border-[#E5E1DA] p-10 flex flex-col"
            >
              <span className="font-display text-[72px] italic text-clay leading-none mb-4 select-none">
                &ldquo;
              </span>
              <p className="font-body text-[17px] leading-[1.65] text-ink flex-1">
                {testimonial.quote}
              </p>
              <div className="mt-8 pt-6 border-t border-[#E5E1DA]">
                <p className="font-body text-[14px] font-medium text-ink">
                  {testimonial.name}
                </p>
                <p className="font-body text-[13px] text-muted">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
