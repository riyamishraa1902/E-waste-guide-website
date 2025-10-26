import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Recycle, Globe2, ShieldCheck, Package, CalendarCheck, Lightbulb } from "lucide-react"

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section
        aria-labelledby="hero-title"
        className="rounded-xl border overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--color-primary) 8%, var(--color-background)) 0%, oklch(0.98 0 95) 100%)",
        }}
      >
        <div className="grid md:grid-cols-2 items-stretch">
          {/* Left copy */}
          <div className="p-8 md:p-12 flex flex-col justify-center gap-4">
            <p className="text-sm text-primary font-medium flex items-center gap-2">
              <Leaf className="h-4 w-4" /> Eco-Friendly Initiative
            </p>
            <h1 id="hero-title" className="text-3xl md:text-5xl font-bold text-balance leading-tight">
              Responsible <span className="text-primary">E-Waste</span> Disposal Made Easy
            </h1>
            <p className="text-muted-foreground text-pretty max-w-prose">
              Learn, schedule pickups, and discover reuse/DIY ideas — all in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/knowledge">Explore Knowledge Hub</Link>
              </Button>
            </div>
          </div>

          {/* Right image */}
          <div className="relative min-h-64 bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/person-holding-go-green-sign.jpeg"
              alt="Person holding a GO GREEN sign"
              className="h-full w-full object-cover rounded-tl-xl md:rounded-tl-none md:rounded-bl-xl shadow-inner"
            />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 md:p-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-3">
              <Recycle className="text-emerald-700 h-6 w-6" />
              <div>
                <p className="text-lg font-semibold">50M+ Tons Recycled</p>
                <p className="text-xs text-muted-foreground">And counting across certified partners</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-3">
              <ShieldCheck className="text-teal-700 h-6 w-6" />
              <div>
                <p className="text-lg font-semibold">95% Materials Recovered</p>
                <p className="text-xs text-muted-foreground">When processed at certified facilities</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-3">
              <Globe2 className="text-emerald-800 h-6 w-6" />
              <div>
                <p className="text-lg font-semibold">180+ Countries Served</p>
                <p className="text-xs text-muted-foreground">Global impact for local communities</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-all hover:-translate-y-0.5">
          <CardContent className="p-6">
            <Package className="h-6 w-6 text-primary" />
            <h3 className="mt-3 font-semibold">Category-wise Guidance</h3>
            <p className="text-sm text-muted-foreground">
              Hazards, recycling steps with images, and Do/Don’t rules for each device.
            </p>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <Link href="/knowledge">Open Knowledge Hub</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-all hover:-translate-y-0.5">
          <CardContent className="p-6">
            <CalendarCheck className="h-6 w-6 text-primary" />
            <h3 className="mt-3 font-semibold">Schedule Pickup</h3>
            <p className="text-sm text-muted-foreground">Fast, safe pickup request with email confirmation.</p>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <Link href="/pickup">Request Pickup</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-all hover:-translate-y-0.5">
          <CardContent className="p-6">
            <Lightbulb className="h-6 w-6 text-primary" />
            <h3 className="mt-3 font-semibold">Awareness & DIY</h3>
            <p className="text-sm text-muted-foreground">Curated videos and references for reuse and DIY projects.</p>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <Link href="/reuse">Visit Awareness Center</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer Section (All Green Box) */}
      <section className="rounded-xl bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span aria-hidden className="inline-block size-8 rounded-full bg-white/30" />
              <div>
                <p className="font-semibold">E-Waste Guide</p>
                <p className="text-xs opacity-80">Sustainable Disposal</p>
              </div>
            </div>
            <p className="mt-3 text-sm opacity-90">
              Leading responsible e-waste management with trusted guidance and certified partners.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="rounded bg-white/20 px-2 py-1 text-xs">Certified R2 Recycler</span>
              <span className="rounded bg-white/20 px-2 py-1 text-xs">ISO 14001 Certified</span>
            </div>
          </div>

          <div>
            <p className="mb-3 font-semibold">Quick Links</p>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="/knowledge" className="hover:underline">Knowledge Hub</a></li>
              <li><a href="/pickup" className="hover:underline">Pickup Request</a></li>
              <li><a href="/reuse" className="hover:underline">Awareness Center</a></li>
              <li><a href="#recycling-centers" className="hover:underline">Find Recycling Centers</a></li>
              <li><a href="#certifications" className="hover:underline">Certification Programs</a></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-semibold">About Us</p>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="/about" className="hover:underline">Our Mission</a></li>
              <li><a href="/#how" className="hover:underline">How It Works</a></li>
              <li><a href="/#impact" className="hover:underline">Environmental Impact</a></li>
              <li><a href="/#partners" className="hover:underline">Partnerships</a></li>
              <li><a href="/#careers" className="hover:underline">Careers & Press</a></li>
            </ul>
          </div>

          <div id="contact">
            <p className="mb-3 font-semibold">Contact Us</p>
            <div className="space-y-2 text-sm opacity-90">
              <p>123 Green Technology Blvd, EcoCity, EC 12345</p>
              <p>+1 (800) ECO-WASTE</p>
              <p>info@ewasteguide.com</p>
              <div className="mt-2">
                <p className="font-medium">Business Hours</p>
                <p>Mon–Fri: 8:00–18:00</p>
                <p>Sat: 9:00–16:00</p>
                <p>Sun: Closed</p>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Social Links inside green box */}
        <div className="px-6 pb-6">
          <div className="flex justify-center gap-5 flex-wrap text-sm font-medium">
            <a href="#" aria-label="Facebook" className="underline-offset-4 hover:underline">Facebook</a>
            <a href="#" aria-label="Twitter" className="underline-offset-4 hover:underline">Twitter</a>
            <a href="#" aria-label="Instagram" className="underline-offset-4 hover:underline">Instagram</a>
            <a href="#" aria-label="LinkedIn" className="underline-offset-4 hover:underline">LinkedIn</a>
            <a href="#" aria-label="YouTube" className="underline-offset-4 hover:underline">YouTube</a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/20 px-6 py-4 text-xs opacity-90">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
            <p>© {new Date().getFullYear()} E-Waste Guide. All rights reserved.</p>
            <div className="flex gap-3">
              <a href="#" className="hover:underline underline-offset-4">Privacy Policy</a>
              <a href="#" className="hover:underline underline-offset-4">Terms of Service</a>
              <a href="#" className="hover:underline underline-offset-4">Cookie Policy</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
