"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Battery, Zap, ShieldCheck, Clock } from "lucide-react"

const features = [
  {
    icon: Battery,
    title: "Premium Quality",
    desc: "Only the best brands like Exide, Amaron, and Luminous for your vehicles and homes.",
  },
  {
    icon: Zap,
    title: "Instant Service",
    desc: "Fast delivery and installation across the city within 2 hours of your call.",
  },
  {
    icon: ShieldCheck,
    title: "Full Warranty",
    desc: "Every battery comes with an official manufacturer warranty for complete peace of mind.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "Battery breakdown? Our emergency response team is available around the clock.",
  },
]

export function Features() {
  return (
    <section id="services" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">
              Why Choose <span className="text-primary">MAHIR?</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              We aren't just selling batteries; we're selling reliability. Our expert team ensures your power needs are
              met with precision.
            </p>
          </div>
          <div className="text-7xl font-black text-primary/10 select-none hidden lg:block">01 SERVICES</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 h-full bg-background/50 border-white/5 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-500" />
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <f.icon className="text-primary w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
