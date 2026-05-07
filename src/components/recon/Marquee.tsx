const items = [
  "Civil Engineering", "Electrical & Automation", "Mechanical Engineering",
  "Mining Engineering", "General Contracting", "Architectural Services",
  "Quality Assured", "Zambian-Owned",
];

const Marquee = () => (
  <div className="relative bg-primary text-primary-foreground py-5 overflow-hidden border-y border-accent/20">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...items, ...items].map((item, i) => (
        <span key={i} className="mx-8 font-display font-semibold uppercase tracking-[0.2em] text-sm flex items-center gap-8">
          {item}
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;