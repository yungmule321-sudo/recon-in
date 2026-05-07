import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, FileText } from "lucide-react";
import bg from "@/assets/project-steel-frame.jpg";

const CTA = () => {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <img src={bg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-radial opacity-60" />
      </div>

      <div className="container relative mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-background/80 text-xs uppercase tracking-[0.25em] font-semibold mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-glow-pulse" /> Ready when you are
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-background leading-[1.05]">
            Let's build the <span className="text-gradient-accent">future</span> together.
          </h2>
          <p className="mt-7 text-lg text-background/75 max-w-2xl mx-auto">
            Tell us about your project. We'll respond with a clear, costed and engineered path forward.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-accent text-accent-foreground font-semibold shadow-glow hover:scale-105 transition-spring"
            >
              Contact Us
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full glass text-background font-semibold border border-background/20 hover:border-accent transition-smooth"
            >
              <FileText size={18} /> Request a Quote
            </a>
            <a
              href="https://wa.me/260969369569"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[hsl(140_70%_35%)] text-background font-semibold hover:bg-[hsl(140_70%_30%)] transition-smooth"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;