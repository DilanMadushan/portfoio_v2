import { useScrollReveal } from "@/hooks/useScrollReveal";

const experiences = [
  {
    role: "Software Engineering Intern",
    company: "AVANCE SOLUTIONS",
    year: "2025",
    desc: "Contributed to real-world software development projects, applying full-stack skills in a professional team environment. Gained hands-on experience with production-level codebases, collaborative workflows, and modern development practices.",
  },
  {
    role: "Demonstrator",
    company: "IJSE — Institute of Software Engineering",
    year: "2023",
    desc: "Assisted instructors in delivering practical lab sessions for software engineering students. Explained complex programming concepts, provided guidance during exercises, and supported peers in building their technical foundations.",
  },
];

const ExperienceSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="py-24 md:py-32 bg-dark-2 dot-pattern relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-orange/60 mb-2 block">Work History</span>
        <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-16">
          EXPERI<span className="text-orange">ENCE</span>
        </h2>

        <div className="flex flex-col gap-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="group relative bg-dark-3/60 border border-orange/10 p-6 md:p-8 hover:border-orange/30 transition-all hover:-translate-y-1"
            >
              {/* Left orange bar */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange/30 group-hover:bg-orange transition-colors" />

              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-heading text-2xl text-foreground">{exp.role}</h3>
                  <span className="font-mono text-sm text-orange uppercase tracking-wider">{exp.company}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{exp.year}</span>
              </div>
              <p className="font-body text-foreground/70 leading-relaxed">{exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
