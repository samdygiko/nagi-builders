import Image from "next/image";
import FadeUp from "./FadeUp";

const services = [
  {
    name: "Extensions",
    description: "Single and double-storey extensions that add light, space, and lasting value to your home.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80&auto=format",
    alt: "House extension under construction",
  },
  {
    name: "Loft Conversions",
    description: "Transform unused roof space into beautiful bedrooms, offices, or playrooms.",
    image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80&auto=format",
    alt: "Loft conversion with natural light",
  },
  {
    name: "New Builds",
    description: "Complete new-build homes managed from groundwork to final fix and handover.",
    image: "https://images.unsplash.com/photo-1590724378832-b04be6efe2f1?w=800&q=80&auto=format",
    alt: "New build home exterior",
  },
  {
    name: "Renovations",
    description: "Full property renovations and refurbishments — structural work, plastering, decorating.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80&auto=format",
    alt: "Interior renovation in progress",
  },
  {
    name: "Kitchens & Bathrooms",
    description: "Fully fitted kitchens and bathrooms with quality materials and professional finish.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format",
    alt: "Modern kitchen renovation",
  },
  {
    name: "Commercial",
    description: "Office fitouts, retail refurbs and commercial builds across Lancashire.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&auto=format",
    alt: "Commercial building exterior",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 px-6 bg-[#F7F5F1]">
      <div className="max-w-7xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-4">
          What We Do
        </p>
        <FadeUp>
          <h2 className="font-display text-[40px] lg:text-[48px] font-normal tracking-[-0.02em] text-ink mb-16">
            From first brick to final fix.
          </h2>
        </FadeUp>

        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          {services.map((service) => (
            <div
              key={service.name}
              className="group border border-[#E5E1DA] hover:border-clay transition-all duration-250 hover:-translate-y-[3px] bg-white overflow-hidden"
              style={{ transition: "border-color 0.25s, transform 0.25s" }}
            >
              <div className="relative" style={{ aspectRatio: "1/1" }}>
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-[22px] font-normal text-ink mb-2">
                  {service.name}
                </h3>
                <p className="font-body text-[15px] text-muted leading-[1.6] mb-4">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="font-body text-[13px] text-clay hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
                >
                  Learn more →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
