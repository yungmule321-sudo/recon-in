import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Award, ShieldCheck, Clock, Lightbulb, Users } from "lucide-react";

const reasons = [
  { icon: Award, title: "Industry Expertise", desc: "Multidisciplinary team with proven engineering depth across sectors." },
  { icon: ShieldCheck, title: "Quality Assurance", desc: "Rigorous standards, safety-first culture, certified-grade execution." },
  { icon: Clock, title: "Timely Delivery", desc: "Disciplined project management that respects your timelines and budgets." },
  { icon: Lightbulb, title: "Innovative Solutions", desc: "Modern engineering practices tailored to local challenges." },
  { icon: Users, title: "Client-Centric", desc: "Transparent partnerships built around your objectives and KPIs." },
];

const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 35, suffix: "+", label: "Clients Served" },
  { value: 12, suffix: "+", label: "Years Combined Experience" },
  { value: 7, suffix: "", label: "Engineering Disciplines" },
];

const Counter = ({ to, suffix }: { to: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1600;
    const start = performance.now();
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
};

const WhyUs = () => {
  return (
    <section className="relative py-28 lg:py-36 bg-secondary text-background overflow-hidden noise">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary-glow/15 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs uppercase tracking-[0.25em] font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Why Choose RECON
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Engineered confidence — <span className="text-gradient-accent">end to end.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-20">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="p-6 rounded-2xl glass border border-background/10 hover:border-accent/50 hover:-translate-y-2 transition-spring group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:scale-110 transition-spring">
                <r.icon className="text-accent group-hover:text-accent-foreground transition-smooth" size={22} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{r.title}</h3>
              <p className="text-sm text-background/65 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-background/10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-5xl md:text-6xl font-bold text-gradient-accent">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-xs md:text-sm uppercase tracking-[0.2em] text-background/65">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;