"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

const VALUES = [
  {
    icon: "♻️",
    title: "Sustainability",
    desc: "Promoting a circular economy through material reuse and responsible recycling.",
  },
  {
    icon: "👥",
    title: "Community",
    desc: "Engaging citizens and local organizations in environmental awareness and action.",
  },
  {
    icon: "📍",
    title: "Accessibility",
    desc: "Making e‑waste disposal easy, convenient, and free for everyone.",
  },
  {
    icon: "💙",
    title: "Impact",
    desc: "Measuring and sharing the positive change we create for our planet.",
  },
]

const STATS = [
  { target: 10000, suffix: "+", label: "Devices Recycled" },
  { target: 500, suffix: "+", label: "Pickup Requests" },
  { target: 50, suffix: "+", label: "Partner Facilities" },
]

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return count
}

function StatCard({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const count = useCountUp(target)
  return (
    <div className="rounded-xl border bg-card p-6 text-center">
      <div className="text-3xl font-bold text-primary">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-24 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-balance">About E‑Waste Guide</h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            We're dedicated to creating a sustainable future by making electronic waste disposal accessible,
            educational, and environmentally responsible for everyone.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="mt-3 text-muted-foreground text-pretty">
              Electronic waste is one of the fastest-growing waste streams globally. Improper disposal leads to toxic
              leaching, resource loss, and environmental harm. Our mission is to bridge the gap between consumers and
              proper e‑waste disposal solutions through education, convenience, and innovation.
            </p>
            <p className="mt-2 text-muted-foreground text-pretty">
              We empower individuals and organizations to make informed decisions, reducing pollution and promoting a
              circular economy where materials are reused and recycled responsibly.
            </p>
          </div>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border shadow-lg">
            <Image
              src="/person-holding-go-green-sign.jpeg"
              alt="Person holding GO GREEN sign for sustainable e-waste disposal"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-accent/50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold text-center">Our Values</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-xl border bg-card p-6 text-center">
                <div className="text-4xl" aria-hidden>
                  {v.icon}
                </div>
                <h3 className="mt-3 font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground text-pretty">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-center">Our Impact</h2>
        <div className="mt-8 grid sm:grid-cols-3 gap-6">
          {STATS.map((s) => (
            <StatCard key={s.label} target={s.target} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-semibold">Join Our Mission</h2>
          <p className="mt-3 text-pretty">
            Together, we can reduce e‑waste pollution and protect our planet for future generations. Start your journey
            today.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/pickup">Get Started Today</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/knowledge">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
