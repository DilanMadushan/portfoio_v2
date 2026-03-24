const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-dark grid-pattern orange-glow-right">
      {/* Background number */}
      <span className="absolute top-20 right-10 font-heading text-[20rem] leading-none text-orange/[0.03] select-none pointer-events-none hidden lg:block">
        01
      </span>

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 w-full relative z-10">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="fade-up delay-1 flex items-center gap-3 mb-6">
            <span className="w-8 h-0.5 bg-orange inline-block" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Full-Stack Developer</span>
          </div>

          {/* Name */}
          <h1 className="font-heading leading-[0.9] mb-6">
            <span className="fade-up delay-2 block text-foreground text-7xl md:text-8xl lg:text-9xl">DILAN</span>
            <span className="fade-up delay-3 block text-orange text-7xl md:text-8xl lg:text-9xl">MADUSANKA</span>
            <span className="fade-up delay-4 block text-foreground text-7xl md:text-8xl lg:text-9xl">FERNANDO</span>
          </h1>

          {/* Subtitle */}
          <p className="fade-up delay-5 font-body text-muted-foreground text-base md:text-lg max-w-xl mb-10 leading-relaxed">
            Building scalable, user-centric web &amp; mobile applications with Java, Spring Boot, and the MERN stack
          </p>

          {/* CTAs */}
          <div className="fade-up delay-6 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="btn-angled bg-orange text-dark font-mono text-sm uppercase tracking-wider px-8 py-3 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(255,107,0,0.4)] transition-all"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="btn-angled border border-foreground/40 text-foreground font-mono text-sm uppercase tracking-wider px-8 py-3 hover:border-orange hover:text-orange hover:-translate-y-0.5 transition-all"
            >
              View Projects
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="fade-up delay-8 absolute bottom-10 left-6 flex flex-col items-center gap-2">
          <div className="w-0.5 h-12 bg-orange/30 relative overflow-hidden">
            <div className="scroll-line w-full h-full bg-orange" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-orange/60">Scroll</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
