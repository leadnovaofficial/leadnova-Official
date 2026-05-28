import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Zap } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToHowItWorks = () => {
    document.querySelector("#how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-background z-0">
        <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/20 blur-[120px] rounded-full mix-blend-screen opacity-50 dark:opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-purple-500/20 blur-[120px] rounded-full mix-blend-screen opacity-50 dark:opacity-20 animate-pulse delay-1000"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-8"
        >
          <Zap size={14} className="fill-primary" />
          <span>The New Standard in B2B Lead Gen</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6 max-w-5xl leading-[1.1]"
        >
          Stop Paying for Leads That <span className="text-gradient">Don't Convert.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed"
        >
          LeadNova is the performance-only B2B growth engine for startups and SMEs. You pay 15-20% commission per qualified lead — nothing until we deliver.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Button
            size="lg"
            className="w-full sm:w-auto text-lg h-14 px-8 bg-gradient-accent text-white border-0 hover:opacity-90 shadow-lg shadow-primary/25 group"
            onClick={scrollToContact}
          >
            Get Qualified Leads
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto text-lg h-14 px-8 border-border bg-background/50 backdrop-blur-sm hover:bg-muted group"
            onClick={scrollToHowItWorks}
          >
            See How It Works
            <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform text-muted-foreground" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 pt-10 border-t border-border/50 w-full max-w-5xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border/50">
            <div className="flex flex-col items-center justify-center pt-4 md:pt-0">
              <span className="text-3xl md:text-4xl font-bold text-foreground mb-1">500+</span>
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Leads Delivered</span>
            </div>
            <div className="flex flex-col items-center justify-center pt-4 md:pt-0">
              <span className="text-3xl md:text-4xl font-bold text-foreground mb-1">3x</span>
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Pipeline Growth</span>
            </div>
            <div className="flex flex-col items-center justify-center pt-4 md:pt-0">
              <span className="text-3xl md:text-4xl font-bold text-foreground mb-1">$0</span>
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Upfront Fees</span>
            </div>
            <div className="flex flex-col items-center justify-center pt-4 md:pt-0">
              <span className="text-3xl md:text-4xl font-bold text-foreground mb-1 text-gradient">100%</span>
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Performance-Based</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
