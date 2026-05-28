import { motion } from "framer-motion";
import { CheckCircle2, XCircle, MinusCircle } from "lucide-react";
import logoPath from "@assets/Logo_1779988293533.png";

type FeatureValue = true | false | "partial";

interface ComparisonFeature {
  feature: string;
  leadnova: FeatureValue;
  belkins: FeatureValue;
  cience: FeatureValue;
  callbox: FeatureValue;
}

const features: ComparisonFeature[] = [
  { feature: "Performance-only pricing", leadnova: true, belkins: false, cience: false, callbox: false },
  { feature: "No monthly retainer required", leadnova: true, belkins: false, cience: false, callbox: false },
  { feature: "AI-powered prospect targeting", leadnova: true, belkins: "partial", cience: "partial", callbox: false },
  { feature: "Revenue share partnership model", leadnova: true, belkins: false, cience: false, callbox: false },
  { feature: "Zero upfront fees", leadnova: true, belkins: false, cience: false, callbox: false },
  { feature: "Personalized multi-channel outreach", leadnova: true, belkins: true, cience: true, callbox: true },
  { feature: "Dedicated account manager", leadnova: true, belkins: true, cience: "partial", callbox: "partial" },
  { feature: "Pay only for qualified leads", leadnova: true, belkins: false, cience: false, callbox: false },
  { feature: "No long-term contracts", leadnova: true, belkins: false, cience: false, callbox: false },
];

function Icon({ value }: { value: FeatureValue }) {
  if (value === true) return <CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" />;
  if (value === false) return <XCircle className="h-5 w-5 text-destructive/60 mx-auto" />;
  return <MinusCircle className="h-5 w-5 text-amber-400 mx-auto" />;
}

export function Comparison() {
  return (
    <section id="comparison" className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Why Choose LeadNova
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            How We Stack Up Against <span className="text-gradient">The Competition</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            See why forward-thinking startups and SMEs choose LeadNova over traditional agencies.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto rounded-2xl border border-border/50 shadow-xl"
        >
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-5 px-6 text-muted-foreground font-medium text-sm w-2/5">Feature</th>
                <th className="py-5 px-4 w-[15%] text-center">
                  <div className="flex flex-col items-center gap-1">
                    <img src={logoPath} alt="LeadNova" className="h-6 w-auto" />
                    <span className="text-xs font-bold text-primary">LeadNova</span>
                  </div>
                </th>
                <th className="py-5 px-4 w-[15%] text-center text-sm font-semibold text-muted-foreground">Belkins</th>
                <th className="py-5 px-4 w-[15%] text-center text-sm font-semibold text-muted-foreground">CIENCE</th>
                <th className="py-5 px-4 w-[15%] text-center text-sm font-semibold text-muted-foreground">Callbox</th>
              </tr>
            </thead>
            <tbody>
              {features.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-border/30 last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-4 px-6 text-sm font-medium">{row.feature}</td>
                  <td className="py-4 px-4 bg-primary/5">
                    <Icon value={row.leadnova} />
                  </td>
                  <td className="py-4 px-4">
                    <Icon value={row.belkins} />
                  </td>
                  <td className="py-4 px-4">
                    <Icon value={row.cience} />
                  </td>
                  <td className="py-4 px-4">
                    <Icon value={row.callbox} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <div className="flex justify-center gap-6 mt-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Included</span>
          <span className="flex items-center gap-1.5"><MinusCircle className="h-4 w-4 text-amber-400" /> Partial</span>
          <span className="flex items-center gap-1.5"><XCircle className="h-4 w-4 text-destructive/60" /> Not included</span>
        </div>
      </div>
    </section>
  );
}
