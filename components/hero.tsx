"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background z-10" />
        <img
          src="/dark-industrial-battery-manufacturing-background.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-50 scale-110"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-[0.3em] bg-primary/10 border border-primary/20 text-primary rounded-full">
            Powering Your World Since 1998
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter text-balance">
            UNLEASH THE <span className="text-primary italic">ENERGY</span> WITHIN
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed text-pretty">
            Mahir Battery House provides top-tier automotive and industrial battery solutions. Reliability that keeps
            you moving, power that never fades.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="rounded-full px-10 py-7 text-lg font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 transition-all glow-hover"
            >
              Explore Products
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-10 py-7 text-lg font-bold uppercase tracking-widest border-primary/50 hover:bg-primary/10 bg-transparent"
            >
              Get A Quote
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll to Discover</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  )
}
