import { useScrollReveal } from "@/hooks/useScrollReveal";

const stats = [
  { value: "4+", label: "Projects" },
  { value: "3+", label: "Years Study" },
  { value: "10+", label: "Technologies" },
];

const image = 'me.png'

const AboutSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-24 md:py-32 bg-dark-2 dot-pattern relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6">
        {/* Label */}
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-orange/60 mb-2 block">Who I Am</span>
        <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-16">
          ABOUT <span className="text-orange">ME</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — styled box */}
          <div className="relative border border-orange/25 p-8 md:p-12 min-h-[320px] flex items-center justify-center overflow-hidden">
            {/* Corner brackets */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-orange z-10" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-orange z-10" />

            {image ? (
              /* Image mode */
              <>
                <img
                  src={image}
                  alt="Profile"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Subtle orange tint overlay to keep the palette cohesive */}
                <div className="absolute inset-0 " />
              </>
            ) : (
              /* Fallback — initials */
              <span className="font-heading text-[8rem] md:text-[10rem] leading-none text-orange/[0.07] select-none">
                DMF
              </span>
            )}

            {/* Badge */}
            <div className="absolute bottom-4 right-4 z-10 bg-orange/10 border border-orange/30 px-3 py-1.5 flex items-center gap-2 backdrop-blur-sm">
              <span className="text-sm">📍</span>
              <span className="font-mono text-xs uppercase tracking-wider text-orange">Moratuwa, SL</span>
            </div>
          </div>

          {/* Right — text */}
          <div className="flex flex-col justify-center gap-5">
            <p className="font-body text-foreground/80 leading-relaxed">
              I'm Dilan Madusanka Fernando, a motivated Full-Stack Developer based in Moratuwa, Sri Lanka. I specialize in crafting robust, scalable applications from concept to deployment.
            </p>
            <p className="font-body text-foreground/80 leading-relaxed">
              My technical foundation spans Java &amp; Spring Boot on the backend and React, Angular &amp; React Native on the frontend — with a strong eye for user experience and clean architecture.
            </p>
            <p className="font-body text-foreground/80 leading-relaxed">
              I thrive in collaborative environments and bring leadership, creativity, and clear communication to every project I work on.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 mt-16 border-t border-orange/15">
          {stats.map((s, i) => (
            <div key={i} className={`py-8 text-center ${i < 2 ? "border-r border-orange/15" : ""}`}>
              <div className="font-heading text-4xl md:text-5xl text-orange">{s.value}</div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
