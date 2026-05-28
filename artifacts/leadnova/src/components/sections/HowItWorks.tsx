import { motion } from "framer-motion";
import { Phone, Cpu, Send, BadgeCheck, Handshake } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Phone className="h-6 w-6 text-white" />,
    title: "Discovery Call",
    description: "We learn your ideal customer profile, target market, competitive landscape, and revenue goals. This becomes the foundation of every campaign.",
  },
  {
    number: "02",
    icon: <Cpu className="h-6 w-6 text-white" />,
    title: "AI Targeting",
    description: "Our AI engine builds hyper-targeted prospect lists using intent signals, technographics, firmographics, and buying behavior data.",
  },
  {
    number: "03",
    icon: <Send className="h-6 w-6 text-white" />,
    title: "Automated Outreach",
    description: "We launch personalized multi-channel campaigns across email, LinkedIn, and phone — tailored to each prospect, at scale.",
  },
  {
    number: "04",
    icon: <BadgeCheck className="h-6 w-6 text-white" />,
    title: "Qualified Lead Delivery",
    description: "You receive only verified, qualified leads who match your exact criteria. You pay the 15-20% commission only when a lead is delivered.",
  },
  {
    number: "05",
    icon: <Handshake className="h-6 w-6 text-white" />,
    title: "Revenue Partnership",
    description: "When a qualified lead becomes a client, our 10% revenue share model kicks in for the first 12 months — creating a clear, time-bound alignment of incentives.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            The Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            From Cold List to Closed Deal in <span className="text-gradient">5 Steps</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            A repeatable, AI-powered system that builds pipeline without burning budget.
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connector line */}
          <div className="absolute left-[27px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent hidden sm:block" />

          <div className="space-y-8 md:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`relative flex flex-col sm:flex-row items-start gap-6 md:gap-0 md:mb-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Step icon centered on line */}
                <div className="md:absolute md:left-1/2 md:-translate-x-1/2 z-10 shrink-0">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-accent shadow-lg shadow-primary/30 flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>

                {/* Content card */}
                <div
                  className={`sm:pl-24 md:pl-0 w-full md:w-5/12 ${
                    i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:ml-auto"
                  }`}
                >
                  <div className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-colors duration-300 group">
                    <span className="text-4xl font-bold text-primary/20 font-display block mb-2 group-hover:text-primary/30 transition-colors">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
