"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  {
    number: "1",
    title: "Sign Up",
    description: "Create your account in seconds. No credit card required to start.",
  },
  {
    number: "2",
    title: "Add Clients",
    description: "Input your client details and set up your projects in minutes.",
  },
  {
    number: "3",
    title: "Manage & Grow",
    description: "Track projects, create quotes, and manage payments — all in one place.",
  },
]

export default function HowItWorks() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Get Started in 3 Simple Steps</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">From zero to organized freelancer in minutes</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 text-center hover:shadow-lg transition-all">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{step.description}</p>
              </Card>
              {i < steps.length - 1 && (
                <motion.div
                  className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <CheckCircle2 className="w-6 h-6 text-primary/30" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
