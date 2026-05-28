import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const industries = [
  "SaaS & Software",
  "E-Commerce",
  "Fintech & Banking",
  "Healthtech & MedTech",
  "Professional Services",
  "Manufacturing",
  "Real Estate",
  "Logistics & Supply Chain",
  "EdTech",
  "Legal & Compliance",
  "Other",
];

const leadTargets = [
  "1–10 leads/month",
  "10–25 leads/month",
  "25–50 leads/month",
  "50–100 leads/month",
  "100+ leads/month",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "",
    leadTarget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.1),transparent_70%)] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4"
          >
            Get Started
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Ready to <span className="text-gradient">Fill Your Pipeline?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Tell us about your business and we'll get back to you within 24 hours to discuss how we can build your pipeline together.
          </motion.p>
        </div>

        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 px-8 rounded-2xl border border-primary/30 bg-primary/5"
            >
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Request Received</h3>
              <p className="text-muted-foreground mb-6">
                We'll review your details and reach out within 24 hours to schedule your discovery call.
              </p>
              <p className="text-sm text-muted-foreground">
                Questions in the meantime?{" "}
                <a href="mailto:support@leadnova.io.com" className="text-primary hover:underline font-medium">
                  support@leadnova.io.com
                </a>
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border/50 bg-card p-8 md:p-10 space-y-6 shadow-xl"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    data-testid="input-name"
                    placeholder="John Smith"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input
                    id="company"
                    data-testid="input-company"
                    placeholder="Acme Corp"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input
                    id="email"
                    data-testid="input-email"
                    type="email"
                    placeholder="john@company.com"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    data-testid="input-phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Industry</Label>
                  <Select onValueChange={(v) => setForm({ ...form, industry: v })}>
                    <SelectTrigger data-testid="select-industry">
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((ind) => (
                        <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Monthly Lead Target</Label>
                  <Select onValueChange={(v) => setForm({ ...form, leadTarget: v })}>
                    <SelectTrigger data-testid="select-lead-target">
                      <SelectValue placeholder="Leads per month" />
                    </SelectTrigger>
                    <SelectContent>
                      {leadTargets.map((target) => (
                        <SelectItem key={target} value={target}>{target}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Tell Us About Your Business</Label>
                <Textarea
                  id="message"
                  data-testid="textarea-message"
                  placeholder="Describe your target customer, current challenges with lead generation, and what success looks like for you..."
                  className="min-h-[120px] resize-none"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <Button
                data-testid="button-submit"
                type="submit"
                size="lg"
                className="w-full h-14 text-base bg-gradient-accent text-white border-0 hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 group"
              >
                Get Qualified Leads — Risk Free
                <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                By submitting, you agree to our privacy policy. No spam — ever.
                Questions? Email{" "}
                <a href="mailto:support@leadnova.io.com" className="text-primary hover:underline">
                  support@leadnova.io.com
                </a>
              </p>
            </motion.form>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <a href="mailto:support@leadnova.io.com" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <Mail className="h-4 w-4 text-primary" />
              support@leadnova.io.com
            </a>
            <span className="hidden sm:block text-border/50">|</span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Response within 24 hours
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
