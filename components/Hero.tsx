import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Mobile: photo on top */}
      <div className="relative w-full h-64 lg:hidden">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80&auto=format"
          alt="Construction site — Nagi Builders LTD"
          fill
          className="object-cover"
          priority
        />
        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
            backgroundSize: "200px 200px",
          }}
        />
      </div>

      {/* Left: content */}
      <div className="relative z-10 flex flex-col justify-center px-6 lg:px-16 xl:px-24 py-20 lg:py-0 w-full lg:w-[55%] bg-[#F7F5F1]">
        <div className="max-w-xl">
          <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-6">
            Blackburn &amp; Lancashire
          </p>
          <h1 className="font-display text-[40px] lg:text-[64px] xl:text-[80px] font-normal leading-[1.05] tracking-[-0.02em] text-ink mb-6">
            Building Blackburn&apos;s homes with{" "}
            <em className="italic">care</em> since day one.
          </h1>
          <p className="font-body text-[17px] lg:text-[18px] leading-[1.6] text-muted mb-10 max-w-md">
            From extensions and loft conversions to full new builds — we&apos;re
            a family firm from Blackburn serving Lancashire with honest pricing,
            clean sites and time-served tradesmen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="font-body bg-clay text-white rounded-full px-7 py-3.5 text-[15px] font-medium hover:bg-[#b04826] transition-all duration-200 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
            >
              Request a quote
            </a>
            <a
              href="#projects"
              className="font-body border border-ink text-ink rounded-full px-7 py-3.5 text-[15px] font-medium hover:bg-ink hover:text-[#F7F5F1] transition-all duration-200 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              See our work →
            </a>
          </div>
          {/* Stat row */}
          <div className="mt-12 pt-8 border-t border-[#E5E1DA]">
            <p className="font-body text-sm text-muted">
              20+ years combined experience &middot; Fully insured &middot; Blackburn &amp; Lancashire-wide
            </p>
          </div>
        </div>
      </div>

      {/* Right: photo — desktop full-bleed */}
      <div className="hidden lg:block relative flex-1">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80&auto=format"
          alt="Construction site — Nagi Builders LTD"
          fill
          className="object-cover"
          priority
        />
        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
            backgroundSize: "200px 200px",
          }}
        />
      </div>
    </section>
  );
}
