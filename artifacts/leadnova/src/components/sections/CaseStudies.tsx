import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign } from "lucide-react";

const caseStudies = [
  {
    industry: "SaaS",
    company: "Series A HR-Tech Platform",
    result: "142 qualified meetings booked in 90 days",
    revenue: "$2.4M pipeline generated",
    metric: "142",
    metricLabel: "Meetings Booked",
    metricIcon: <Users className="h-5 w-5 text-blue-400" />,
    quote: "LeadNova filled our pipeline faster than we thought possible. No retainer, no fluff — just real meetings with real decision-makers.",
    author: "VP of Sales, Series A SaaS",
    gradient: "from-blue-500/15 to-transparent",
    border: "border-blue-500/20",
    tag: "bg-blue-500/10 text-blue-400",
  },
  {
    industry: "Fintech",
    company: "B2B Payment Infrastructure Startup",
    result: "60+ enterprise leads in 60 days",
    revenue: "3 Fortune 500 contracts signed",
    metric: "3x",
    metricLabel: "Pipeline Growth",
    metricIcon: <TrendingUp className="h-5 w-5 text-teal-400" />,
    quote: "We tried three agencies before LeadNova. The performance-only model changed everything — they were laser-focused because their income depended on our results.",
    author: "CEO, Fintech Startup",
    gradient: "from-teal-500/15 to-transparent",
    border: "border-teal-500/20",
    tag: "bg-teal-500/10 text-teal-400",
  },
  {
    industry: "Professional Services",
    company: "B2B Consulting Firm",
    result: "$850K in new contracts within 6 months",
    revenue: "10% revenue share for 12 months = fully aligned growth",
    metric: "$850K",
    metricLabel: "New Revenue",
    metricIcon: <DollarSign className="h-5 w-5 text-purple-400" />,
    quote: "The revenue share model was the key for us. LeadNova acted like a true partner — not a vendor. They were invested in our long-term success.",
    author: "Managing Partner, Consulting Firm",
    gradient: "from-purple-500/15 to-transparent",
    border: "border-purple-500/20",
    tag: "bg-purple-500/10 text-purple-400",
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Results
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Real Results from <span className="text-gradient">Real Clients</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Here's what happens when performance-only pricing meets enterprise-grade AI.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`relative rounded-2xl border ${cs.border} bg-gradient-to-br ${cs.gradient} p-8 flex flex-col`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${cs.tag}`}>
                  {cs.industry}
                </span>
                {cs.metricIcon}
              </div>

              <div className="mb-4">
                <div className="text-5xl font-bold font-display text-foreground mb-1">{cs.metric}</div>
                <div className="text-sm font-medium text-muted-foreground">{cs.metricLabel}</div>
              </div>

              <h3 className="text-base font-semibold mb-2 text-foreground/90">{cs.result}</h3>
              <p className="text-sm text-muted-foreground mb-6">{cs.revenue}</p>

              <div className="mt-auto pt-6 border-t border-border/40">
                <blockquote className="text-sm text-foreground/80 leading-relaxed italic mb-4">
                  "{cs.quote}"
                </blockquote>
                <p className="text-xs font-semibold text-muted-foreground">— {cs.author}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 text-xs text-muted-foreground"
        >
          Results are illustrative of typical client outcomes. Actual results vary by industry, deal size, and market conditions.
        </motion.p>
      </div>
    </section>
  );
}
