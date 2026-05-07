import { motion } from "framer-motion";
import { Target, Eye, Gem } from "lucide-react";
import building from "@/assets/project-building.jpg";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To deliver sustainable, high-quality engineering solutions that empower communities, industries, and national stakeholders across Zambia.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To become Zambia's most trusted multidisciplinary engineering partner — a benchmark for innovation, integrity, and execution.",
  },
  {
    icon: Gem,
    title: "Our Values",
    text: "Excellence, innovation, reliability, safety and unwavering accountability on every project we touch.",
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-28 lg:py-36 bg-background overflow-hidden">
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-gradient-radial opacity-30" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated aspect-[4/5]">
              <img src={building} alt="Building construction" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-6 lg:-right-12 bg-primary text-primary-foreground p-7 rounded-2xl shadow-elevated max-w-xs">
              <div className="font-display text-5xl font-bold text-accent leading-none">7+</div>
              <div className="mt-2 text-sm text-primary-foreground/80">
                Engineering disciplines under one roof
              </div>
            </div>
            <div className="absolute -top-6 -left-6 w-28 h-28 rounded-2xl bg-accent/20 blur-2xl" />
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs uppercase tracking-[0.25em] font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" /> About RECON
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
              A trusted partner for Zambia's most ambitious{" "}
              <span className="text-gradient-primary">engineering</span> challenges.
            </h2>
            <div className="mt-7 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                RECON Investments Limited is a wholly Zambian-owned engineering services company specializing in Civil Engineering, Electrical & Automation, Mechanical Engineering, Mining Engineering, Contracting, and General Supply Services.
              </p>
              <p>
                The company is driven by a commitment to delivering sustainable, high-quality solutions that meet the needs of individuals, communities, and national stakeholders — contributing meaningfully to Zambia's economic and social development.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="p-5 rounded-xl bg-muted/50 border border-border hover:border-accent/40 hover:bg-card transition-smooth group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-spring">
                    <p.icon className="text-primary-foreground" size={18} />
                  </div>
                  <div className="font-display font-semibold text-foreground mb-1">{p.title}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;