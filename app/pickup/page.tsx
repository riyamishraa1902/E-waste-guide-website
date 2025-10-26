import { PickupForm } from "@/components/pickup/pickup-form"

export default function PickupPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border bg-gradient-to-r from-emerald-50 to-teal-50 p-6">
        <h1 className="text-3xl font-semibold text-emerald-900">Schedule an E‑Waste Pickup</h1>
        <p className="mt-1 text-sm text-emerald-800">
          Responsible recycling with certified partners. Complete the form and we’ll email a confirmation.
        </p>
        
      </section>
      <PickupForm />
    </div>
  )
}
