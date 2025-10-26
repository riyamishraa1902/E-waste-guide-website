import { AgencyDirectory } from "@/components/agencies/agency-directory"

export default function AgenciesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Certified Agencies</h1>
      <p className="text-muted-foreground">
        Find certified e‑waste collection partners near you. Contact agencies to schedule pickups.
      </p>
      <AgencyDirectory />
    </div>
  )
}
