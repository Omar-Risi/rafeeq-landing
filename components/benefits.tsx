"use client"

import { Card } from "@/components/ui/card"
import { Clock, Brain, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  {
    icon: Clock,
    title: "Save Time",
    description: "Stop spending hours on admin work. Automate your workflow and focus on what you do best.",
  },
  {
    icon: Brain,
    title: "Peace of Mind",
    description: "Never miss a deadline or forget a client detail. Everything is organized and accessible.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description: "With better organization and professional quotes, you'll impress clients and land more projects.",
  },
]

export default function Benefits() {
  return (
    <section className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Why Freelancers Choose Rafeeq</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 text-center hover:shadow-lg transition-all">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{benefit.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
