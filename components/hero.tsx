"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Users, FileText, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="space-y-4">
            <motion.div
              className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-medium text-primary">Built to to aid aid Freelancers</span>
            </motion.div>
            <motion.h1
              className="text-5xl md:text-6xl font-bold text-foreground text-balance"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Simple CRM for Freelancers
            </motion.h1>
            <motion.p
              className="text-lg text-foreground/70 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Organize your clients, projects, and payments — all in one place. Stop juggling spreadsheets and emails.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button size="lg" className="rounded-full gap-2 group">
              Get 1 Month Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Social Proof */}
          {/*   <motion.div */}
          {/*     className="space-y-3 pt-4" */}
          {/*     initial={{ opacity: 0 }} */}
          {/*     whileInView={{ opacity: 1 }} */}
          {/*     transition={{ duration: 0.6, delay: 0.5 }} */}
          {/*     viewport={{ once: true }} */}
          {/*   > */}
          {/*     <p className="text-sm text-foreground/60 font-medium">Trusted by freelancers across Oman</p> */}
          {/*     <div className="flex items-center gap-4"> */}
          {/*       <div className="flex -space-x-2"> */}
          {/*         {[1, 2, 3, 4].map((i) => ( */}
          {/*           <motion.div */}
          {/*             key={i} */}
          {/*             className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center border-2 border-background" */}
          {/*             initial={{ opacity: 0, scale: 0.8 }} */}
          {/*             whileInView={{ opacity: 1, scale: 1 }} */}
          {/*             transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }} */}
          {/*             viewport={{ once: true }} */}
          {/*           > */}
          {/*             <span className="text-xs font-bold text-primary-foreground">{i}</span> */}
          {/*           </motion.div> */}
          {/*         ))} */}
          {/*       </div> */}
          {/*       <span className="text-sm text-foreground/70">10+ active freelancers</span> */}
          {/*     </div> */}
          {/*   </motion.div> */}
        </motion.div>


        {/* Right - App Preview */}
        <motion.div
          className="relative h-96 md:h-full min-h-96"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-3xl" />
          <motion.div
            className="relative bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20 shadow-2xl backdrop-blur"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <div className="space-y-4">
              {/* Mock Dashboard */}
              <div className="bg-white/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <div className="h-2 bg-foreground/10 rounded-full w-3/4" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <div className="h-2 bg-foreground/10 rounded-full w-1/2" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <div className="h-2 bg-foreground/10 rounded-full w-2/3" />
                  </div>
                </div>
              </div>
              <div className="bg-white/50 rounded-lg h-24" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
