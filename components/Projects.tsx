import Image from "next/image";
import FadeUp from "./FadeUp";

const projects = [
  {
    name: "Victorian Terrace Refurb",
    tag: "Blackburn",
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80&auto=format",
    alt: "Victorian terrace house refurbishment",
    wide: true,
  },
  {
    name: "Two-Storey Extension",
    tag: "Darwen",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format",
    alt: "Two storey house extension",
    wide: false,
  },
  {
    name: "Loft Conversion",
    tag: "Accrington",
    image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80&auto=format",
    alt: "Loft conversion bedroom",
    wide: false,
  },
  {
    name: "New-Build Home",
    tag: "Ribble Valley",
    image: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=800&q=80&auto=format",
    alt: "New build detached home",
    wide: false,
  },
  {
    name: "Kitchen Renovation",
    tag: "Blackburn",
    image: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80&auto=format",
    alt: "Modern kitchen renovation",
    wide: false,
  },
  {
    name: "Commercial Shopfit",
    tag: "Blackburn",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format",
    alt: "Commercial shop interior fitout",
    wide: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 px-6 bg-[#F7F5F1]">
      <div className="max-w-7xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-4">
          Recent Work
        </p>
        <FadeUp>
          <h2 className="font-display text-[40px] lg:text-[48px] font-normal tracking-[-0.02em] text-ink mb-12">
            A few jobs we&apos;re proud of.
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[300px]">
          {projects.map((project, i) => (
            <div
              key={project.name}
              className={`relative group overflow-hidden ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Project info on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-1">
                  {project.tag}
                </p>
                <h3 className="font-display text-[22px] font-normal text-white">
                  {project.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="font-body text-[15px] text-clay hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
          >
            View all projects →
          </a>
        </div>
      </div>
    </section>
  );
}
