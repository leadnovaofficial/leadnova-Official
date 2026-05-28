import { motion } from "framer-motion";
import { BatteryWarning, Clock3, TrendingDown, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Problem() {
  const problems = [
    {
      title: "Retainers Drain Budget",
      description: "You pay thousands monthly with absolutely zero guarantees. Whether they book 10 meetings or 0, they still get paid.",
      icon: <BatteryWarning className="h-6 w-6 text-destructive" />
    },
    {
      title: "Low-Quality Leads",
      description: "Agencies inflate their numbers with unqualified prospects just to hit their targets, wasting your sales team's time.",
      icon: <Clock3 className="h-6 w-6 text-amber-500" />
    },
    {
      title: "Misaligned Incentives",
      description: "Their goal is to keep you paying the retainer as long as possible. Your goal is closed revenue. The math doesn't work.",
      icon: <TrendingDown className="h-6 w-6 text-destructive" />
    }
  ];

  return (
    <section id="problem" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Traditional Lead Gen Agencies Are <span className="text-destructive">Failing You</span></h2>
          <p className="text-lg text-muted-foreground">
            The old agency model is broken. It shifts all the financial risk onto you while protecting their margins.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-border/50 bg-background/50 hover:bg-background transition-colors">
                <CardContent className="pt-8">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                    {problem.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {problem.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden border border-primary/20 bg-card p-1"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background z-0" />
          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">The <span className="text-gradient">LeadNova</span> Way</h3>
              <ul className="space-y-4">
                {[
                  "Zero upfront fees or monthly retainers",
                  "Pay strictly per qualified meeting/lead",
                  "AI-targeted lists matching your exact ICP",
                  "We only win when you see actual pipeline growth"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                    <span className="text-foreground/90 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-5/12 bg-background rounded-xl border border-border p-6 shadow-xl w-full">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-muted-foreground">Setup Fee</span>
                  <span className="font-bold text-foreground">$0.00</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-muted-foreground">Monthly Retainer</span>
                  <span className="font-bold text-foreground">$0.00</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-semibold text-lg text-foreground">You Only Pay For</span>
                  <span className="font-bold text-xl text-primary">Qualified Leads</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
