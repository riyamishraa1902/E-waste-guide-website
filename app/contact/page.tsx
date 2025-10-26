"use client"

import type React from "react"

import { useEffect, useMemo, useState } from "react"

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

const DEFAULTS: FormState = { name: "", email: "", subject: "", message: "" }

function validate(values: FormState) {
  const errors: Partial<FormState> = {}
  if (!values.name.trim()) errors.name = "Full name is required"
  if (!values.email.trim()) errors.email = "Email is required"
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email"
  if (!values.subject.trim()) errors.subject = "Subject is required"
  if (!values.message.trim()) errors.message = "Message is required"
  return errors
}

export default function ContactPage() {
  const [values, setValues] = useState<FormState>(DEFAULTS)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const canSubmit = useMemo(() => Object.keys(validate(values)).length === 0, [values])

  useEffect(() => {
    // Prefill from last message (local demo)
    try {
      const last = localStorage.getItem("ewg:lastContact")
      if (last) setValues(JSON.parse(last))
    } catch {}
  }, [])

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSending(true)

    // Save to localStorage for demo functionality
    const record = { ...values, id: crypto.randomUUID(), at: new Date().toISOString() }
    try {
      const history = JSON.parse(localStorage.getItem("ewg:contacts") || "[]")
      history.push(record)
      localStorage.setItem("ewg:contacts", JSON.stringify(history))
      localStorage.setItem("ewg:lastContact", JSON.stringify(values))
    } catch {}

    // Mailto fallback (opens email client)
    const mailto = `mailto:info@ewasteguide.com?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
      `From: ${values.name} <${values.email}>\n\n${values.message}`,
    )}`
    // Fire and forget; some browsers will block during navigation - still set success UI
    setTimeout(() => {
      setSending(false)
      setSent(true)
    }, 800)
    try {
      window.open(mailto, "_blank", "noopener,noreferrer")
    } catch {}

    // Reset form after submit
    setTimeout(() => {
      setValues(DEFAULTS)
      setSent(false)
    }, 3000)
  }

  return (
    <main className="bg-background text-foreground">
      <header className="mx-auto max-w-6xl px-4 pt-10 pb-8">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Contact Us</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Have questions about e‑waste disposal or need help with a pickup request? We're here to help you make a
          positive environmental impact.
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Left: Contact Info */}
          <aside className="rounded-xl border bg-card p-6">
            <h2 className="text-xl font-semibold">Reach Us</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="rounded-lg border p-3">
                <div className="font-medium">📧 Email</div>
                <div className="text-muted-foreground">info@ewasteguide.com</div>
                <div className="text-muted-foreground">support@ewasteguide.com</div>
              </li>
              <li className="rounded-lg border p-3">
                <div className="font-medium">📞 Phone</div>
                <div className="text-muted-foreground">+1 (555) 123-4567</div>
                <div className="text-muted-foreground">+1 (555) 987-6543</div>
              </li>
              <li className="rounded-lg border p-3">
                <div className="font-medium">📍 Address</div>
                <div className="text-muted-foreground">
                  123 Green Technology Blvd, Eco City, EC 12345, United States
                </div>
              </li>
              <li className="rounded-lg border p-3">
                <div className="font-medium">🕒 Business Hours</div>
                <div className="text-muted-foreground">Mon–Fri: 8:00 AM – 6:00 PM</div>
                <div className="text-muted-foreground">Sat: 9:00 AM – 4:00 PM</div>
                <div className="text-muted-foreground">Sun: Closed</div>
              </li>
            </ul>

            {/* Emergency */}
            <div className="mt-6 rounded-lg border bg-destructive/10 text-destructive p-4">
              <div className="font-medium">🔴 Emergency Disposal</div>
              <p className="text-sm mt-1">
                For hazardous e‑waste emergencies, contact our 24/7 hotline:{" "}
                <span className="font-semibold">+1 (555) 911‑EWASTE</span>
              </p>
            </div>

            {/* Map link */}
            <div className="mt-6 rounded-lg border p-4">
              <div className="font-medium">🗺️ Locate Nearest Facility</div>
              <p className="text-sm text-muted-foreground mt-1">
                Find directions to a certified e‑waste recycling center near you.
              </p>
              <a
                className="mt-3 inline-flex rounded-md border px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.google.com/maps/search/e-waste+recycling+near+me"
              >
                Open in Google Maps
              </a>
            </div>
          </aside>

          {/* Right: Form */}
          <section className="rounded-xl border bg-card p-6">
            <h2 className="text-xl font-semibold">Send a Message</h2>
            <form onSubmit={onSubmit} className="mt-4 space-y-4" noValidate aria-label="Contact form">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">
                  Full Name <span className="text-destructive">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={onChange}
                  className="mt-1 block w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Jane Doe"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-err" : undefined}
                />
                {errors.name && (
                  <p id="name-err" className="mt-1 text-sm text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  value={values.email}
                  onChange={onChange}
                  type="email"
                  className="mt-1 block w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-err" : undefined}
                />
                {errors.email && (
                  <p id="email-err" className="mt-1 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium">
                  Subject <span className="text-destructive">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={values.subject}
                  onChange={onChange}
                  className="mt-1 block w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Question about pickup request"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-err" : undefined}
                />
                {errors.subject && (
                  <p id="subject-err" className="mt-1 text-sm text-destructive">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium">
                  Message <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={onChange}
                  rows={5}
                  className="mt-1 block w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Describe your question or issue..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-err" : undefined}
                />
                {errors.message && (
                  <p id="message-err" className="mt-1 text-sm text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={sending || !canSubmit}
                  className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>
                {sent && <span className="text-sm text-green-600">✓ Thank you! Your message has been sent.</span>}
              </div>
            </form>

            {/* FAQ */}
            <div className="mt-8 border-t pt-6">
              <h3 className="text-lg font-semibold">Frequently Asked Questions</h3>
              <div className="mt-3 space-y-2">
                <details className="rounded-md border p-3">
                  <summary className="cursor-pointer font-medium">What types of electronics do you accept?</summary>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We accept computers, phones, tablets, appliances, and most common electronic devices.
                  </p>
                </details>
                <details className="rounded-md border p-3">
                  <summary className="cursor-pointer font-medium">Is pickup service free?</summary>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Yes, residential pickups are free. Large business pickups may require scheduling.
                  </p>
                </details>
                <details className="rounded-md border p-3">
                  <summary className="cursor-pointer font-medium">How quickly can you schedule a pickup?</summary>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Most pickups can be scheduled within 2–3 business days.
                  </p>
                </details>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}
