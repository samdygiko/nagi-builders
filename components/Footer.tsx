import FadeUp from "./FadeUp";

const services = [
  "Extensions",
  "Loft Conversions",
  "New Builds",
  "Renovations",
  "Kitchens & Bathrooms",
  "Commercial",
];

const quickLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#F7F5F1] px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/[0.08]">
            {/* Col 1: Brand */}
            <div>
              <a
                href="#"
                className="font-display text-[22px] font-normal text-[#F7F5F1] hover:text-clay transition-colors duration-200 block mb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
              >
                Nagi Builders
              </a>
              <p className="font-body text-[14px] text-[#6B6760] leading-[1.6] mb-6">
                Trusted builders across Blackburn &amp; Lancashire
              </p>
              <address className="not-italic">
                <p className="font-body text-[14px] text-[#6B6760] leading-[1.8]">
                  3 Canterbury St<br />
                  Blackburn<br />
                  BB2 2HP
                </p>
                <a
                  href="tel:07462173625"
                  className="font-body text-[14px] text-clay hover:underline mt-3 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
                >
                  07462 173625
                </a>
              </address>
            </div>

            {/* Col 2: Services */}
            <div>
              <p className="font-body text-[11px] uppercase tracking-[0.15em] text-[#6B6760] mb-5">
                Services
              </p>
              <ul className="flex flex-col gap-2.5">
                {services.map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="font-body text-[14px] text-[#F7F5F1]/70 hover:text-[#F7F5F1] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Quick links */}
            <div>
              <p className="font-body text-[11px] uppercase tracking-[0.15em] text-[#6B6760] mb-5">
                Quick Links
              </p>
              <ul className="flex flex-col gap-2.5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-[14px] text-[#F7F5F1]/70 hover:text-[#F7F5F1] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-body text-[13px] text-[#6B6760]">
            © 2026 Nagi Builders LTD. Registered in England &amp; Wales.
          </p>
          <a
            href="https://dygiko.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[13px] text-[#6B6760] hover:text-[#F7F5F1] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
          >
            Built by Dygiko →
          </a>
        </div>
      </div>
    </footer>
  );
}
