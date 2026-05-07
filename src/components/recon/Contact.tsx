import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message received", { description: "We'll be in touch within one business day." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 bg-background overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-radial opacity-30" />

      <div className="container relative mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs uppercase tracking-[0.25em] font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Get in touch
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Start a conversation with <span className="text-gradient-primary">our engineers.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Whether it's a new build, a structural review, or a turnkey industrial project — share the brief and we'll respond with clarity.
            </p>

            <div className="mt-10 space-y-5">
              <a href="tel:+260969369569" className="flex items-center gap-4 p-5 rounded-xl bg-muted/40 border border-border hover:border-accent transition-smooth group">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-spring">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Phone</div>
                  <div className="font-display font-semibold text-foreground">+260 969 369 569</div>
                </div>
              </a>
              <a href="mailto:1recon01@gmail.com" className="flex items-center gap-4 p-5 rounded-xl bg-muted/40 border border-border hover:border-accent transition-smooth group">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-spring">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                  <div className="font-display font-semibold text-foreground">1recon01@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center gap-4 p-5 rounded-xl bg-muted/40 border border-border">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Headquarters</div>
                  <div className="font-display font-semibold text-foreground">Lusaka, Zambia</div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl overflow-hidden border border-border h-48 bg-muted relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30 grid-pattern" />
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
                Map preview — Lusaka, Zambia
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative p-8 lg:p-10 rounded-2xl bg-gradient-dark text-background shadow-elevated overflow-hidden noise"
          >
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-background/60 mb-2">Full Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg bg-background/5 border border-background/15 text-background placeholder:text-background/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-smooth"
                  placeholder="Jane Mwansa"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-background/60 mb-2">Email Address</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg bg-background/5 border border-background/15 text-background placeholder:text-background/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-smooth"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-background/60 mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg bg-background/5 border border-background/15 text-background placeholder:text-background/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-smooth resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-3 px-7 py-4 rounded-lg bg-gradient-accent text-accent-foreground font-semibold shadow-glow hover:scale-[1.02] transition-spring"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;