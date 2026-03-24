import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Phone, Mail, MapPin } from "lucide-react";

const contacts = [
  { icon: Phone, label: "Phone", value: "+94 75 032 6612" },
  { icon: Mail, label: "Email", value: "dilanmadushanka6013@gmail.com" },
  { icon: MapPin, label: "Location", value: "Moratuwa, Sri Lanka" },
];

const ContactSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="py-24 md:py-32 bg-dark orange-glow-bottom relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-orange/60 mb-2 block">Let's Connect</span>
        <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-4">
          GET IN <span className="text-orange">TOUCH</span>
        </h2>
        <p className="font-body text-muted-foreground max-w-xl mx-auto mb-14 leading-relaxed">
          I'm open to new opportunities, collaborations and conversations. Feel free to reach out — I'll get back to you!
        </p>

        {/* Contact cards */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          {contacts.map((c) => (
            <div
              key={c.label}
              className="bg-dark-3/60 border border-orange/10 p-6 flex flex-col items-center gap-3 hover:border-orange/30 transition-all flex-1 max-w-xs mx-auto sm:mx-0"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-orange/10 border border-orange/20">
                <c.icon size={20} className="text-orange" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{c.label}</span>
              <span className="font-body text-sm text-foreground/90">{c.value}</span>
            </div>
          ))}
        </div>

        {/* Social buttons */}
        <div className="flex justify-center gap-4">
          <a
            href="https://linkedin.com/in/dilan-madushanka"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-angled bg-orange text-dark font-mono text-xs uppercase tracking-wider px-6 py-2.5 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(255,107,0,0.4)] transition-all"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/DilanMadushan"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-angled border border-foreground/40 text-foreground font-mono text-xs uppercase tracking-wider px-6 py-2.5 hover:border-orange hover:text-orange hover:-translate-y-0.5 transition-all"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
