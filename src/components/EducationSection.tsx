import { useScrollReveal } from "@/hooks/useScrollReveal";

const items = [
  { year: "2022 — 2025", title: "Software Engineering Graduate", place: "IJSE — Institute of Software Engineering" },
  { year: "2021", title: "G.C.E Ordinary Level", place: "Prince of Wales' College" },
];

const EducationSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="education" className="py-24 md:py-32 bg-dark grid-pattern relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-orange/60 mb-2 block">Academic Path</span>
        <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-16">
          <span className="text-orange">EDUCATION</span>
        </h2>

        {/* Timeline */}
        <div className="relative pl-8 md:pl-12">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange via-orange/40 to-transparent" />

          {items.map((item, i) => (
            <div key={i} className="relative mb-12 last:mb-0">
              {/* Dot */}
              <div className="absolute -left-8 md:-left-12 top-1 w-4 h-4 rounded-full border-2 border-orange bg-dark shadow-[0_0_12px_rgba(255,107,0,0.4)]" />
              <span className="font-mono text-xs uppercase tracking-wider text-orange mb-1 block">{item.year}</span>
              <h3 className="font-heading text-2xl md:text-3xl text-foreground mb-1">{item.title}</h3>
              <p className="font-body text-muted-foreground">{item.place}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
