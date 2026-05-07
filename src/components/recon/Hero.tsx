import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, FileText } from "lucide-react";
import { useRef } from "react";
import hero from "@/assets/hero-engineering.jpg";
import logo from "@/assets/recon-logo.jpg";

const Hero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen w-full overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={hero} alt="Engineering Zambia's future" className="w-full h-full object-cover" />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial opacity-70" />
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Floating accent shapes */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[8%] w-72 h-72 rounded-full bg-accent/10 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-[5%] w-96 h-96 rounded-full bg-primary-glow/15 blur-3xl"
      />

      <motion.div style={{ opacity }} className="relative z-10 container mx-auto px-6 pt-40 pb-24 min-h-screen flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-3 self-start mb-8 px-4 py-2 rounded-full glass border border-accent/30"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-glow-pulse" />
          <span className="text-background/90 text-xs uppercase tracking-[0.25em] font-medium">
            Wholly Zambian-Owned Engineering Firm
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="font-display font-bold text-background leading-[0.95] text-5xl md:text-7xl lg:text-[5.5rem] max-w-5xl"
        >
          Engineering Excellence.{" "}
          <span className="text-gradient-accent">Sustainable Solutions.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 text-lg md:text-xl text-background/75 max-w-2xl leading-relaxed"
        >
          Delivering innovative, high-quality engineering and infrastructure
          solutions across Zambia and beyond — from civil and structural works to
          mining, mechanical, and electrical systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <a
            href="#services"
            className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-accent text-accent-foreground font-semibold shadow-glow hover:scale-105 transition-spring"
          >
            Our Services
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full glass text-background font-semibold border border-background/20 hover:border-accent hover:text-accent transition-smooth"
          >
            <Phone size={18} /> Contact Us
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full text-background/90 font-semibold border border-background/15 hover:bg-background/5 transition-smooth"
          >
            <FileText size={18} /> Request a Quote
          </a>
        </motion.div>

        {/* Floating logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2"
        >
          <div className="relative animate-float">
            <div className="absolute inset-0 rounded-full bg-accent/30 blur-3xl scale-110" />
            <div className="relative w-44 h-44 rounded-full overflow-hidden ring-4 ring-accent/40 shadow-elevated">
              <img src={logo} alt="RECON logo" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl"
        >
          {[
            { v: "50+", l: "Projects Delivered" },
            { v: "12+", l: "Years Combined" },
            { v: "7", l: "Service Lines" },
            { v: "100%", l: "Zambian-Owned" },
          ].map((s, i) => (
            <div key={i} className="border-l-2 border-accent/60 pl-4">
              <div className="font-display text-3xl md:text-4xl font-bold text-background">{s.v}</div>
              <div className="text-xs uppercase tracking-wider text-background/60 mt-1">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-background/60 text-xs tracking-[0.3em] uppercase"
      >
        Scroll
      </motion.div>
    </section>
  );
};

export default Hero;