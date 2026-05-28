import { motion } from "framer-motion";
import { BrainCircuit, Database, Mail, BarChart2, GitBranch, Layers } from "lucide-react";

const advantages = [
  {
    icon: <BrainCircuit className="h-7 w-7 text-blue-400" />,
    title: "AI Prospect Intelligence",
    description: "Deep analysis of buying intent signals, technographic stacks, funding events, and company growth patterns to identify the highest-conversion targets.",
    color: "from-blue-500/10 to-blue-500/5",
    border: "border-blue-500/20",
  },
  {
    icon: <Database className="h-7 w-7 text-teal-400" />,
    title: "Enriched Data Pipelines",
    description: "Real-time data enrichment from 50+ sources — verified emails, direct dials, LinkedIn profiles, and company intelligence in a single clean list.",
    color: "from-teal-500/10 to-teal-500/5",
    border: "border-teal-500/20",
  },
  {
    icon: <Mail className="h-7 w-7 text-purple-400" />,
    title: "Personalization at Scale",
    description: "AI generates unique, research-backed messages for every prospect. Not mail-merge. Real personalization that references their business context.",
    color: "from-purple-500/10 to-purple-500/5",
    border: "border-purple-500/20",
  },
  {
    icon: <GitBranch className="h-7 w-7 text-cyan-400" />,
    title: "Multi-Channel Orchestration",
    description: "Synchronized campaigns across email, LinkedIn outreach, and phone sequences — timed and adapted based on prospect engagement signals.",
    color: "from-cyan-500/10 to-cyan-500/5",
    border: "border-cyan-500/20",
  },
  {
    icon: <Layers className="h-7 w-7 text-indigo-400" />,
    title: "Automated Follow-Up Sequences",
    description: "Intelligent multi-touch follow-up sequences that adapt in real-time based on open rates, replies, and behavior — never letting a warm lead go cold.",
    color: "from-indigo-500/10 to-indigo-500/5",
    border: "border-indigo-500/20",
  },
  {
    icon: <BarChart2 className="h-7 w-7 text-emerald-400" />,
    title: "Real-Time Analytics",
    description: "Live dashboards showing campaign performance, open rates, reply rates, and qualified meetings booked — full transparency at every stage.",
    color: "from-emerald-500/10 to-emerald-500/5",
    border: "border-emerald-500/20",
  },
];

export function AIAdvantage() {
  return (
    <section id="ai-advantage" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            The Technology
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            The Intelligence Stack <span className="text-gradient">Behind LeadNova</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Enterprise-grade AI and automation that most companies can't build in-house — operating as your dedicated growth engine.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`rounded-2xl border ${item.border} bg-gradient-to-br ${item.color} p-6 backdrop-blur-sm hover:scale-[1.02] transition-transform duration-300 cursor-default`}
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-background/60 border border-border/50 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
