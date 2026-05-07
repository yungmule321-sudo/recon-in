import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/recon-logo.jpg";

const Footer = () => {
  return (
    <footer className="relative bg-charcoal text-charcoal-foreground pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="container relative mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-charcoal-foreground/10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-accent/40">
                <img src={logo} alt="RECON" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">RECON</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-charcoal-foreground/60">Investments Ltd.</div>
              </div>
            </div>
            <p className="text-sm text-charcoal-foreground/65 leading-relaxed">
              A wholly Zambian-owned multidisciplinary engineering firm — engineered for excellence.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Linkedin, Twitter].map((I, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-smooth">
                  <I size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-display font-semibold mb-5 text-accent uppercase tracking-wider text-sm">Quick Links</div>
            <ul className="space-y-3 text-sm text-charcoal-foreground/70">
              {["About", "Services", "Projects", "Industries", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="hover:text-accent transition-smooth">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-display font-semibold mb-5 text-accent uppercase tracking-wider text-sm">Services</div>
            <ul className="space-y-3 text-sm text-charcoal-foreground/70">
              <li>Civil Engineering</li>
              <li>Electrical & Automation</li>
              <li>Mechanical Engineering</li>
              <li>Mining Engineering</li>
              <li>General Contracting</li>
            </ul>
          </div>

          <div>
            <div className="font-display font-semibold mb-5 text-accent uppercase tracking-wider text-sm">Contact</div>
            <ul className="space-y-3 text-sm text-charcoal-foreground/70">
              <li className="flex items-start gap-2"><Phone size={14} className="mt-0.5 text-accent" /> +260 969 369 569</li>
              <li className="flex items-start gap-2"><Mail size={14} className="mt-0.5 text-accent" /> 1recon01@gmail.com</li>
              <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 text-accent" /> Lusaka, Zambia</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-foreground/50">
          <div>© {new Date().getFullYear()} RECON Investments Limited. All rights reserved.</div>
          <div className="font-mono uppercase tracking-[0.2em]">Excellence · Innovate · Transforge</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;