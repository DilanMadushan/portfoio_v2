import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    num: "01",
    name: "Green Shadow",
    tech: ["Java", "Spring Boot", "JWT", "MySQL", "Maven"],
    desc: "Full-stack crop management system handling Crops, Farmers, Suppliers, Inventory and Orders with complete CRUD operations and robust transaction management.",
  },
  {
    num: "02",
    name: "Movie Explorer",
    tech: ["React", "Redux", "MUI", "TMDB API"],
    desc: "Web application to browse and discover movies with intuitive interfaces for viewing top-rated titles, managing a personal favorites list, and seamless TMDB integration.",
  },
  {
    num: "03",
    name: "Article-360",
    tech: ["React Native", "Express", "Prisma", "JWT"],
    desc: "Mobile article management application featuring a responsive UI, secure JWT authentication, and full transaction management built on a modern cross-platform stack.",
  },
  {
    num: "04",
    name: "MR Green",
    tech: ["JavaFX", "JDBC", "MySQL", "Jasper Reports"],
    desc: "Desktop greenhouse management system using MVC and Layered Architecture with comprehensive operations management and professional Jasper Reports integration.",
  },
];

const ProjectsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="py-24 md:py-32 bg-dark-2 dot-pattern relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-orange/60 mb-2 block">Selected Work</span>
        <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-16">
          KEY <span className="text-orange">PROJECTS</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.num}
              className="project-card relative bg-dark-3/60 border border-orange/10 p-6 md:p-8 hover:border-orange/30 hover:-translate-y-1 transition-all overflow-hidden group"
            >
              {/* Faded number */}
              <span className="absolute top-3 left-4 font-heading text-6xl text-orange/[0.06] select-none pointer-events-none">
                {p.num}
              </span>

              <h3 className="font-heading text-3xl text-foreground mb-3 relative z-10">{p.name}</h3>
              <p className="font-body text-foreground/70 leading-relaxed mb-5 relative z-10">{p.desc}</p>

              <div className="flex flex-wrap gap-2 relative z-10">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] uppercase tracking-wider text-orange border border-orange/25 px-2.5 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
