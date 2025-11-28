"use client"

import { Card } from "@/components/ui/card"
import { Users, Briefcase, FileCheck, Kanban } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Users,
    title: "Client Management",
    description:
      "Store and update all your client details easily. Keep phone numbers, emails, and project history in one secure place.",
  },
  {
    icon: Briefcase,
    title: "Project Tracking",
    description:
      "Link projects to clients and track progress. Never lose sight of what you're working on or who it's for.",
  },
  {
    icon: FileCheck,
    title: "Generate Quotes",
    description:
      "Quickly create professional quotes with templates. Send them directly to clients and track acceptance status.",
  },
  {
    icon: Kanban,
    title: "Project Status Board",
    description:
      "Visualize your workflow with custom stages: To-Do → Doing → Done. Drag, drop, and manage everything smoothly.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Everything You Need to Run Your Business
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Powerful features designed to make freelancing simpler and more organized
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 hover:shadow-lg transition-all duration-300 hover:border-primary/50">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
