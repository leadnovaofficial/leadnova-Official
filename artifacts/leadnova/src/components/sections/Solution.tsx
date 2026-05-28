import { motion } from "framer-motion";
import { BrainCircuit, Target, Zap, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Solution() {
  const features = [
    {
      title: "AI-Powered Prospecting",
      description: "We don't just scrape lists. Our AI analyzes buying signals, technographics, and intent data to find prospects actively looking for your solution.",
      icon: <BrainCircuit className="h-6 w-6 text-white" />
    },
    {
      title: "Hyper-Personalization",
      description: "Generic outreach is dead. We use AI to craft highly personalized messaging across email and LinkedIn that cuts through the noise.",
      icon: <Target className="h-6 w-6 text-white" />
    },
    {
      title: "Multi-Channel Sequences",
      description: "We orchestrate complex campaigns across email, LinkedIn, and phone, catching your prospects where they are most responsive.",
      icon: <Zap className="h-6 w-6 text-white" />
    },
    {
      title: "Real-Time Pipeline Analytics",
      description: "Full transparency. Track campaigns, open rates, replies, and qualified meetings booked in real-time through your dedicated dashboard.",
      icon: <BarChart3 className="h-6 w-6 text-white" />
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">AI-Powered Business Development. <br/><span className="text-gradient">Performance-Only Pricing.</span></h2>
          <p className="text-lg text-muted-foreground">
            We operate as an extension of your sales team, armed with enterprise-grade tech and AI to fill your calendar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-border/40 bg-card hover:border-primary/30 transition-all duration-300 overflow-hidden group">
                <CardContent className="p-8 relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500" />
                  
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-accent shadow-lg shadow-primary/20">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
