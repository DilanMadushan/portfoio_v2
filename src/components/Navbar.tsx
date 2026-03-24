import { useState } from "react";

const links = ["Home", "About", "Education", "Experience", "Skills", "Projects", "Contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-orange/15 bg-dark/70">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#home" className="font-heading text-2xl tracking-wider text-foreground">
          DM<span className="text-orange">.</span>FERNANDO
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="nav-link font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-orange transition-colors"
            >
              {l}
            </a>
          ))}
          <a
            href="/H.A_Dilan_Madusanka_Fernando.pdf"
            download
            className="btn-angled bg-orange text-dark font-mono text-xs uppercase tracking-wider px-5 py-2 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(255,107,0,0.4)] transition-all"
          >
            Download CV
          </a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="lg:hidden flex flex-col gap-1.5 cursor-none">
          <span className={`block w-6 h-0.5 bg-foreground transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-dark-2 border-t border-orange/15 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="font-mono text-sm uppercase tracking-widest text-muted-foreground hover:text-orange transition-colors"
            >
              {l}
            </a>
          ))}
          <a
            href="/H.A_Dilan_Madusanka_Fernando.pdf"
            download
            className="btn-angled bg-orange text-dark font-mono text-xs uppercase tracking-wider px-5 py-2 w-fit"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
