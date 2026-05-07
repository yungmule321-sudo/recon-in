import { motion } from "framer-motion";
import {
  HardHat, Zap, Wrench, Mountain, Building2, Truck, Compass, ArrowUpRight,
} from "lucide-react";

const services = [
  { icon: HardHat, title: "Civil Engineering", desc: "Residential & commercial buildings, structural works, water and sewer networks, plumbing, and end-to-end project management." },
  { icon: Zap, title: "Electrical & Automation", desc: "Turnkey electrical solutions, electric fencing, sensor gate installation, and industrial automation systems." },
  { icon: Wrench, title: "Mechanical Engineering", desc: "Turnkey mechanical solutions, metal fabrication, carpentry & joinery, instrumentation and control." },
  { icon: Mountain, title: "Mining Engineering", desc: "Specialised mining services, infrastructure support and operational engineering for the extractives sector." },
  { icon: Building2, title: "General Contracting", desc: "Full-scope general contracting and supervision for buildings, roads, drainage and bridges." },
  { icon: Truck, title: "General Supply Services", desc: "Strategic sourcing, vendor partnerships, industrial cleaning, sanitation and labour hiring." },
  { icon: Compass, title: "Architectural Services", desc: "Design-led architecture, planning and consultancy aligned with your investment goals." },
];

const Services = () => {
  return (
    <section id="services" className="relative py-28 lg:py-36 bg-gradient-dark text-background overflow-hidden noise">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial opacity-40" />

      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs uppercase tracking-[0.25em] font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> What We Do
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">
            One stop. <span className="text-gradient-accent">Every build.</span>
          </h2>
          <p className="mt-6 text-background/70 text-lg max-w-2xl leading-relaxed">
            A full multidisciplinary engineering capability — designed to deliver complex projects with precision, safety and accountability.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.a
              key={s.title}
              href="#contact"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group relative p-7 rounded-2xl glass border border-background/10 hover:border-accent/50 transition-smooth overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-smooth" />
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-smooth" />

              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-accent-glow flex items-center justify-center shadow-glow group-hover:scale-110 group-hover:rotate-6 transition-spring">
                    <s.icon className="text-accent-foreground" size={24} />
                  </div>
                  <ArrowUpRight className="text-background/40 group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-smooth" size={20} />
                </div>
                <h3 className="font-display text-xl font-semibold text-background mb-2">{s.title}</h3>
                <p className="text-sm text-background/70 leading-relaxed">{s.desc}</p>

                <div className="mt-6 pt-5 border-t border-background/10 flex items-center justify-between text-xs uppercase tracking-wider text-background/50 group-hover:text-accent transition-smooth">
                  <span>Learn more</span>
                  <span className="font-mono">0{i + 1}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;