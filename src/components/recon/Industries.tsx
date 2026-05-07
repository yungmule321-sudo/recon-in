import { motion } from "framer-motion";
import { Pickaxe, Building, HardHat, Zap, Factory } from "lucide-react";

const industries = [
  { icon: Pickaxe, name: "Mining", desc: "Engineering for extractives." },
  { icon: Building, name: "Infrastructure", desc: "Roads, bridges & utilities." },
  { icon: HardHat, name: "Construction", desc: "Residential & commercial." },
  { icon: Zap, name: "Energy", desc: "Power & electrical systems." },
  { icon: Factory, name: "Industrial Development", desc: "Plants & facilities." },
];

const Industries = () => {
  return (
    <section id="industries" className="relative py-28 lg:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs uppercase tracking-[0.25em] font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Industries We Serve
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Powering Zambia's most demanding{" "}
            <span className="text-gradient-primary">sectors.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-card to-muted border border-border hover:border-accent transition-smooth overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 blur-2xl transition-smooth" />
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center mb-5 group-hover:rotate-6 transition-spring">
                  <ind.icon size={24} />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-1">{ind.name}</h3>
                <p className="text-sm text-muted-foreground">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;