import Image from "next/image";
import FadeUp from "./FadeUp";

const stats = [
  { value: "200+", label: "Projects completed" },
  { value: "100%", label: "Fully insured" },
  { value: "5★", label: "Client rating" },
  { value: "Local", label: "Based in BB2, Blackburn" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 bg-[#F7F5F1]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20 items-start">
          {/* Left: tall portrait photo */}
          <div className="relative w-full" style={{ minHeight: "500px" }}>
            <Image
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80&auto=format"
              alt="Builder working on site — Nagi Builders LTD"
              fill
              className="object-cover"
            />
          </div>

          {/* Right: content */}
          <div className="flex flex-col justify-start">
            <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-4">
              About Us
            </p>
            <FadeUp>
              <h2 className="font-display text-[36px] lg:text-[42px] font-normal tracking-[-0.02em] text-ink mb-6 leading-[1.1]">
                A Blackburn family firm that turns up, finishes the job, and leaves the site clean.
              </h2>
            </FadeUp>
            <p className="font-body text-[17px] lg:text-[18px] leading-[1.6] text-muted mb-10">
              We&apos;re based at 3 Canterbury St, Blackburn, and we work across Blackburn,
              Darwen, Accrington, Burnley and wider Lancashire. Every job comes with a clear
              written quote, no hidden costs, and a single point of contact from first call
              to handover. Our tradesmen are time-served, our sites are kept clean daily,
              and we communicate through WhatsApp so you always know what&apos;s happening.
            </p>

            {/* Stats 2×2 grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#E5E1DA] p-6"
                >
                  <p className="font-display text-[40px] font-normal text-clay leading-none mb-2">
                    {stat.value}
                  </p>
                  <p className="font-body text-[14px] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
