import { motion } from "framer-motion";
import {
  Code2, ShoppingCart, Landmark, HeartPulse, Briefcase,
  Factory, Building2, Truck, GraduationCap, Scale,
  Rocket, LineChart
} from "lucide-react";

const industries = [
  { name: "SaaS & Software", icon: <Code2 className="h-6 w-6" /> },
  { name: "E-Commerce", icon: <ShoppingCart className="h-6 w-6" /> },
  { name: "Fintech & Banking", icon: <Landmark className="h-6 w-6" /> },
  { name: "Healthtech & MedTech", icon: <HeartPulse className="h-6 w-6" /> },
  { name: "Professional Services", icon: <Briefcase className="h-6 w-6" /> },
  { name: "Manufacturing", icon: <Factory className="h-6 w-6" /> },
  { name: "Real Estate & PropTech", icon: <Building2 className="h-6 w-6" /> },
  { name: "Logistics & Supply Chain", icon: <Truck className="h-6 w-6" /> },
  { name: "EdTech & Training", icon: <GraduationCap className="h-6 w-6" /> },
  { name: "Legal & Compliance", icon: <Scale className="h-6 w-6" /> },
  { name: "Startups & Scaleups", icon: <Rocket className="h-6 w-6" /> },
  { name: "Investment & VC", icon: <LineChart className="h-6 w-6" /> },
];

export function Industries() {
  return (
    <section id="industries" className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Industry Coverage
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            We've Generated Leads Across <span className="text-gradient">Every Major B2B Vertical</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Whatever your industry, we've built pipelines for businesses that look just like yours.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {industries.map((industry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="group flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/40 hover:bg-card/80 transition-all duration-300 cursor-default hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-gradient-accent group-hover:text-white transition-all duration-300">
                {industry.icon}
              </div>
              <span className="text-sm font-medium text-center leading-tight">{industry.name}</span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 text-muted-foreground text-sm"
        >
          Don't see your industry? <a href="#contact" className="text-primary hover:underline font-medium">Let's talk</a> — our system adapts to any B2B vertical.
        </motion.p>
      </div>
    </section>
  );
}
