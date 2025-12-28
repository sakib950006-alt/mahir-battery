import Link from "next/link"
import { Zap, Facebook, Twitter, Instagram, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-lg">
                <Zap className="text-primary-foreground w-5 h-5 fill-current" />
              </div>
              <span className="text-lg font-bold tracking-tighter uppercase">MAHIR BATTERY</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Reliable energy solutions for home, car, and industrial needs. Your trusted partner in power for over two
              decades.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">
                <Facebook size={18} />
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">
                <Twitter size={18} />
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">
                <Instagram size={18} />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Contact Info</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-primary" /> Sector 10, Main Market, City
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary" /> info@mahirbattery.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
            <p className="text-xs text-muted-foreground mb-4">Get the latest battery tips and offers.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-primary"
              />
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-[10px] text-muted-foreground uppercase tracking-[0.2em]">
          © 2025 MAHIR BATTERY HOUSE. ALL RIGHTS RESERVED. DESIGNED WITH PRECISION.
        </div>
      </div>
    </footer>
  )
}
