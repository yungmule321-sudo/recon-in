import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import steel from "@/assets/project-steel-frame.jpg";
import structure from "@/assets/project-structure.jpg";
import concrete from "@/assets/project-concrete.jpg";
import building from "@/assets/project-building.jpg";
import crane from "@/assets/project-crane.jpg";
import engineer from "@/assets/project-engineer.jpg";

type Cat = "All" | "Civil" | "Mining" | "Electrical" | "Mechanical";

const projects: { img: string; title: string; cat: Exclude<Cat, "All">; location: string }[] = [
  { img: steel, title: "Industrial Steel Structure", cat: "Mechanical", location: "Lusaka" },
  { img: structure, title: "Commercial Frame Erection", cat: "Civil", location: "Kitwe" },
  { img: concrete, title: "Foundation & Slab Works", cat: "Civil", location: "Ndola" },
  { img: building, title: "Multi-Storey Build-Out", cat: "Civil", location: "Lusaka" },
  { img: crane, title: "Heavy Lift & Roof Install", cat: "Mining", location: "Solwezi" },
  { img: engineer, title: "On-Site Engineering Supervision", cat: "Electrical", location: "Copperbelt" },
];

const cats: Cat[] = ["All", "Civil", "Mining", "Electrical", "Mechanical"];

const Projects = () => {
  const [active, setActive] = useState<Cat>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.cat === active);

  return (
    <section id="projects" className="relative py-28 lg:py-36 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs uppercase tracking-[0.25em] font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Selected Work
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Built to perform.{" "}
              <span className="text-gradient-primary">Engineered to last.</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-smooth border ${
                  active === c
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "bg-transparent text-muted-foreground border-border hover:border-accent hover:text-accent"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative rounded-2xl overflow-hidden shadow-card aspect-[4/5] cursor-pointer"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-[transform] duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-90 group-hover:opacity-95 transition-smooth" />
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />

                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-accent text-accent-foreground">
                    {p.cat}
                  </span>
                </div>
                <div className="absolute top-5 right-5 w-10 h-10 rounded-full glass flex items-center justify-center text-background opacity-0 group-hover:opacity-100 transition-smooth">
                  <ArrowUpRight size={18} />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                  <div className="text-xs uppercase tracking-[0.2em] text-background/70 mb-1">{p.location}</div>
                  <h3 className="font-display font-semibold text-xl group-hover:text-accent-glow transition-smooth">
                    {p.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;