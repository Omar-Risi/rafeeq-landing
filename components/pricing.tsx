"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { motion } from "framer-motion"

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Simple, Transparent Pricing</h2>
          <p className="text-lg text-foreground/70">Choose the plan that works best for your freelance business</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Monthly Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 hover:shadow-lg transition-all">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">Monthly Plan</h3>
                <p className="text-foreground/70 text-sm mb-4">Perfect for getting started</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-primary">5</span>
                  <span className="text-xl text-foreground/70">OMR</span>
                </div>
                <p className="text-foreground/60 text-sm mt-2">per month, cancel anytime</p>
              </div>
              <Button className="w-full rounded-full mb-8">Start Now</Button>
              <ul className="space-y-3">
                {[
                  "Up to 10 clients",
                  "Unlimited projects",
                  "Quote generation",
                  "Project status board",
                  "Email support",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-foreground/80">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Yearly Plan - Highlighted */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 hover:shadow-lg transition-all border-primary/50 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold">
                Save 17%
              </div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">Yearly Plan</h3>
                <p className="text-foreground/70 text-sm mb-4">Best value for serious freelancers</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-primary">50</span>
                  <span className="text-xl text-foreground/70">OMR</span>
                </div>
                <p className="text-foreground/60 text-sm mt-2">per year (billed annually)</p>
                <p className="text-primary text-sm font-medium mt-3">That's just 4.17 OMR/month!</p>
              </div>
              <Button className="w-full rounded-full mb-8 bg-primary">Try Rafeeq Today</Button>
              <ul className="space-y-3">
                {[
                  "Up to 50 clients",
                  "Unlimited projects",
                  "Advanced quote templates",
                  "Priority support",
                  "Payment tracking",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-foreground/80">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>

        <motion.div
          className="text-center mt-12 pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-foreground/70 mb-4">No credit card required. Cancel anytime.</p>
          <p className="text-sm text-foreground/60">
            All plans include a 14-day free trial with full access to all features.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
