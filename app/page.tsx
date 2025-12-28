import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { ProductsShowcase } from "@/components/products-showcase"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <Features />
      <ProductsShowcase />

      <ContactSection />

      {/* Call to Action Section */}
      <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-black mb-8 uppercase tracking-tighter leading-none">
            DON'T LET YOUR <br /> <span className="opacity-80">POWER FADE AWAY</span>
          </h2>
          <p className="text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto uppercase tracking-wide">
            Get a free battery health check-up today. We come to you.
          </p>
          <button className="bg-black text-white rounded-full px-12 py-5 text-lg font-black uppercase tracking-widest hover:scale-105 transition-transform">
            Book Appointment
          </button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
