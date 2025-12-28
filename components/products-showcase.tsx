"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const products = [
  { name: "Car Batteries", image: "/premium-car-battery.jpg" },
  { name: "Inverter Systems", image: "/modern-home-inverter-system.jpg" },
  { name: "Bike Batteries", image: "/motorcycle-battery.jpg" },
]

export function ProductsShowcase() {
  return (
    <section id="products" className="py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-black mb-20 text-center uppercase tracking-tighter">
          Our <span className="text-primary italic">Power</span> Lineup
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <img
                  src={p.image || "/placeholder.svg"}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <span className="text-primary text-xs font-bold uppercase tracking-[0.3em] mb-2 block">
                    Premium Series
                  </span>
                  <h3 className="text-3xl font-black mb-4 uppercase">{p.name}</h3>
                  <div className="flex items-center gap-2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                    VIEW SPECS <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
