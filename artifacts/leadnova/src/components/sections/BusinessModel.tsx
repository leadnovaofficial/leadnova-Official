import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

const plans = [
  {
    title: "Per Qualified Lead",
    highlight: "15–20%",
    subtitle: "Commission per lead",
    description: "Pay a percentage commission on each verified, qualified lead delivered to you. If we don't deliver, you don't pay.",
    points: [
      "Only pay when criteria are met",
      "Criteria defined by you upfront",
      "No lead, no charge — ever",
    ],
    gradient: "from-blue-500/20 via-blue-500/5 to-transparent",
    border: "border-blue-500/30",
    accentClass: "text-blue-400",
  },
  {
    title: "Revenue Share",
    highlight: "10%",
    subtitle: "Of revenue from that lead",
    description: "For every lead that converts to a paying client, we earn 10% of the revenue they generate — for the first 12 months of that client relationship.",
    points: [
      "Shared upside, true partnership",
      "Ongoing alignment of incentives",
      "We grow only when you grow",
    ],
    gradient: "from-teal-500/20 via-teal-500/5 to-transparent",
    border: "border-teal-500/30",
    accentClass: "text-teal-400",
    featured: true,
  },
  {
    title: "Zero Overhead",
    highlight: "$0",
    subtitle: "Upfront fees or retainers",
    description: "No setup fees, no monthly retainers, no long-term contracts. Your financial risk is zero until we prove our value.",
    points: [
      "No retainers or setup costs",
      "Cancel anytime — no lock-in",
      "Transparent billing always",
    ],
    gradient: "from-purple-500/20 via-purple-500/5 to-transparent",
    border: "border-purple-500/30",
    accentClass: "text-purple-400",
  },
];

export function BusinessModel() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.1),transparent)] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Our Model
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Transparent Pricing. <span className="text-gradient">Zero Risk. Total Alignment.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            We designed our model so we only win when you win. No misaligned incentives. No retainer trap.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`relative rounded-2xl border ${plan.border} bg-gradient-to-br ${plan.gradient} p-8 flex flex-col ${
                plan.featured ? "ring-1 ring-teal-500/40 shadow-xl shadow-teal-500/10 scale-[1.02]" : ""
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-accent text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-primary/30 whitespace-nowrap">
                    True Partnership Model
                  </span>
                </div>
              )}

              <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                {plan.title}
              </p>

              <div className="mb-1">
                <span className={`text-6xl font-bold font-display ${plan.accentClass}`}>
                  {plan.highlight}
                </span>
              </div>
              <p className="text-muted-foreground text-sm font-medium mb-6">{plan.subtitle}</p>

              <p className="text-sm text-foreground/80 leading-relaxed mb-8">{plan.description}</p>

              <ul className="space-y-3 mt-auto">
                {plan.points.map((point, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className={`h-5 w-5 shrink-0 ${plan.accentClass}`} />
                    <span className="text-foreground/90">{point}</span>
                  </li>
                ))}
                <li className="flex items-center gap-3 text-sm">
                  <XCircle className="h-5 w-5 shrink-0 text-destructive/70" />
                  <span className="text-muted-foreground line-through">Monthly retainer</span>
                </li>
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Commission rates are agreed upon during the discovery call based on your industry, deal size, and sales cycle length. All terms are fully transparent — no surprises.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
