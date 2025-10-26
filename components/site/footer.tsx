"use client"

export default function SiteFooter() {
  return (
    <footer className="mt-16 bg-deep text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span aria-hidden className="inline-block size-8 rounded-full bg-white/20" />
            <div>
              <p className="font-semibold">E-Waste Guide</p>
              <p className="text-xs text-white/70">Sustainable Disposal</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-white/80">
            Leading resources for responsible e-waste management and recycling.
          </p>
          <div className="mt-4 flex gap-2">
            <span className="rounded bg-white/10 px-2 py-1 text-xs">R2 Certified</span>
            <span className="rounded bg-white/10 px-2 py-1 text-xs">ISO 14001</span>
          </div>
        </div>

        <div>
          <p className="mb-3 font-semibold">Quick Links</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <a href="/knowledge" className="hover:underline">
                Knowledge Hub
              </a>
            </li>
            <li>
              <a href="/pickup" className="hover:underline">
                Pickup Request
              </a>
            </li>
            <li>
              <a href="/reuse" className="hover:underline">
                Awareness Center
              </a>
            </li>
            <li>
              <a href="#recycling-centers" className="hover:underline">
                Find Recycling Centers
              </a>
            </li>
            <li>
              <a href="#certifications" className="hover:underline">
                Certification Programs
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-semibold">About Us</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <a href="/about" className="hover:underline">
                Our Mission
              </a>
            </li>
            <li>
              <a href="/#how" className="hover:underline">
                How It Works
              </a>
            </li>
            <li>
              <a href="/#impact" className="hover:underline">
                Environmental Impact
              </a>
            </li>
            <li>
              <a href="/#partners" className="hover:underline">
                Partnerships
              </a>
            </li>
            <li>
              <a href="/#careers" className="hover:underline">
                Careers & Press
              </a>
            </li>
          </ul>
        </div>

        <div id="contact">
          <p className="mb-3 font-semibold">Contact Us</p>
          <div className="space-y-2 text-sm text-white/80">
            <p>123 Green Technology Blvd, EcoCity, EC 12345</p>
            <p>+1 (800) ECO-WASTE</p>
            <p>info@ewasteguide.com</p>
            <div>
              <p className="font-medium text-white">Business Hours</p>
              <p>Mon–Fri: 8:00–18:00</p>
              <p>Sat: 9:00–16:00</p>
              <p>Sun: Closed</p>
            </div>
            <div className="flex gap-3 pt-2 text-white/80">
              <a href="#" aria-label="Facebook">
                Fb
              </a>
              <a href="#" aria-label="Twitter">
                Tw
              </a>
              <a href="#" aria-label="Instagram">
                Ig
              </a>
              <a href="#" aria-label="LinkedIn">
                Ln
              </a>
              <a href="#" aria-label="YouTube">
                Yt
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/70 sm:flex-row">
          <p>© {new Date().getFullYear()} E-Waste Guide. All rights reserved.</p>
          <div className="flex gap-3">
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Terms of Service
            </a>
            <a href="#" className="hover:underline">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
