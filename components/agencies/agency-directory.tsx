"use client"

import { useMemo, useState } from "react"
import { AGENCIES } from "./data"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export function AgencyDirectory() {
  const [q, setQ] = useState("")
  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return AGENCIES
    return AGENCIES.filter(
      (a) =>
        a.name.toLowerCase().includes(s) ||
        a.city.toLowerCase().includes(s) ||
        a.certifications.join(" ").toLowerCase().includes(s),
    )
  }, [q])

  const cities = Array.from(new Set(AGENCIES.map((a) => a.city))).sort()

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-3">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, city, or certification..."
          aria-label="Search agencies"
        />
        <div className="md:col-span-2 text-sm text-muted-foreground">
          Browse cities:{" "}
          {cities.map((c, idx) => (
            <button
              key={c}
              className="underline underline-offset-2 mr-2 hover:text-foreground"
              onClick={() => setQ(c)}
              aria-label={`Filter by ${c}`}
            >
              {c}
              {idx < cities.length - 1 ? "," : ""}
            </button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {results.map((a) => (
          <Card key={a.id}>
            <CardHeader>
              <CardTitle className="text-base">{a.name}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-1">
              <p className="text-muted-foreground">{a.city}</p>
              <p>
                Phone:{" "}
                <a className="underline" href={`tel:${a.phone.replace(/\s/g, "")}`}>
                  {a.phone}
                </a>
              </p>
              {a.website ? (
                <p>
                  Website:{" "}
                  <Link className="underline" href={a.website} target="_blank" rel="noreferrer">
                    Visit
                  </Link>
                </p>
              ) : null}
              <p>Certifications: {a.certifications.join(", ")}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      {results.length === 0 && <p className="text-sm text-muted-foreground">No agencies match your query.</p>}
    </div>
  )
}
