import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How does the commission model work?",
    a: "You agree on a commission rate (typically 15-20% of the lead's first deal value) during your discovery call. We only invoice you after a qualified lead has been verified and delivered — meeting all your pre-agreed criteria.",
  },
  {
    q: "What counts as a 'qualified lead'?",
    a: "A qualified lead is defined by criteria you set upfront — typically a decision-maker at a company that matches your ICP, who has confirmed interest in a discovery call or demo. We document these criteria before any campaign begins, so there are no disputes.",
  },
  {
    q: "How long before I see results?",
    a: "Most clients see their first qualified meetings booked within 2-4 weeks of campaign launch. Full ramp typically happens within 30-60 days as our AI targeting and outreach sequences optimize for your ICP.",
  },
  {
    q: "Do I sign a long-term contract?",
    a: "No. There are no long-term contracts or lock-in periods. You can pause or stop campaigns with notice. We keep clients through results, not contracts.",
  },
  {
    q: "What industries do you serve?",
    a: "We serve all major B2B verticals including SaaS, Fintech, Healthtech, E-commerce, Professional Services, Manufacturing, Real Estate, Logistics, EdTech, Legal, and more. Our AI targeting system adapts to any sector.",
  },
  {
    q: "How is LeadNova different from Belkins, CIENCE, or Callbox?",
    a: "All three charge monthly retainers regardless of results. LeadNova operates on a 100% performance-based model — you pay only when qualified leads are delivered. We also offer a 10% revenue share for the first 12 months of each converted client relationship, creating a time-bound alignment no traditional agency offers.",
  },
  {
    q: "What does the AI targeting actually do?",
    a: "Our AI cross-references 50+ data sources to identify prospects with active buying signals — companies hiring for roles relevant to your product, using competitor tools, receiving funding, expanding to new markets, or exhibiting intent behavior online.",
  },
  {
    q: "Can I set criteria for what a qualified lead looks like?",
    a: "Absolutely. You define the exact criteria — company size, industry, geography, revenue range, job title, technology stack, or any combination. Our system filters and verifies every lead against these parameters before delivery.",
  },
  {
    q: "What happens with the 10% revenue share?",
    a: "When a qualified lead we delivered converts into a paying client, we receive 10% of the revenue they generate for the first 12 months of that client relationship. After 12 months, the revenue share ends — the client is fully yours with no ongoing commission.",
  },
  {
    q: "Is there a minimum commitment?",
    a: "There's no minimum contract duration. However, we do have a minimum campaign period of 30 days to allow the targeting and outreach sequences to properly optimize. After that, you're free to continue, pause, or scale at any time.",
  },
  {
    q: "What channels do you use for outreach?",
    a: "We run synchronized campaigns across email, LinkedIn, and phone. The mix is customized based on your target industry and ICP. All outreach is done under your brand or ours — your choice.",
  },
  {
    q: "How do I get started?",
    a: "Fill out the contact form below or book a discovery call. We'll review your ICP, agree on qualification criteria and commission rates, and launch your first campaign within days — not weeks.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Questions We Get <span className="text-gradient">All The Time</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Everything you need to know before you get started.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/30 data-[state=open]:bg-primary/5 transition-colors duration-200"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5 text-sm md:text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-sm md:text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
