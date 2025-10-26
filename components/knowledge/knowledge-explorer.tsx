"use client"

import { useMemo, useState } from "react"
import {
  CATEGORIES,
  type KnowledgeCategory,
  type KnowledgeItem,
  type RecyclingStep,
} from "./data"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Recycle,
  Shield,
  Wrench,
  Trash2,
} from "lucide-react"

export function KnowledgeExplorer() {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return CATEGORIES
    const match = (s: string) => s.toLowerCase().includes(q)
    return CATEGORIES.map((cat) => ({
      ...cat,
      items: cat.items.filter((it) => {
        const base =
          match(it.name) ||
          it.hazards.some(match) ||
          (it.recycling?.some(match) ?? false) ||
          (it.guidelines?.some(match) ?? false) ||
          (it.guidelinesDo?.some(match) ?? false) ||
          (it.guidelinesDont?.some(match) ?? false) ||
          (it.recyclingSteps?.some(
            (st) => match(st.title) || match(st.description)
          ) ?? false)
        return base
      }),
    })).filter((cat) => cat.items.length > 0)
  }, [query])

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-6 space-y-8">
      {/* 🌿 Header Banner */}
      <div className="rounded-xl bg-green-100/70 p-6 shadow-sm text-center">
        <h1 className="text-3xl font-bold text-green-800">
          E-Waste Knowledge Explorer
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Learn how to recycle safely and protect the environment 🌎
        </p>
      </div>

      {/* 🔍 Search Bar & Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            🔍 Explore Categories
          </h2>
          <p className="text-sm text-muted-foreground">
            Search items, hazards, or recycling tips below.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search hazards, items, or guidelines..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="max-w-xs"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-xs text-green-700 underline"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* 📊 Quick Stats Section */}
      <div className="grid sm:grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xl font-bold text-green-700">
            {CATEGORIES.reduce((a, b) => a + b.items.length, 0)}+
          </p>
          <p className="text-xs text-muted-foreground">E-waste Items Listed</p>
        </div>
        <div>
          <p className="text-xl font-bold text-green-700">30+</p>
          <p className="text-xs text-muted-foreground">Recycling Guidelines</p>
        </div>
        <div>
          <p className="text-xl font-bold text-green-700">10+</p>
          <p className="text-xs text-muted-foreground">Hazard Categories</p>
        </div>
      </div>

      {/* 📂 Category Overview Grid */}
      <div className="grid sm:grid-cols-3 gap-4 mt-4">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="border rounded-lg p-4 bg-white hover:shadow-md transition-transform hover:scale-[1.02]"
          >
            <h3 className="font-semibold text-green-700">{cat.title}</h3>
            <p className="text-xs text-muted-foreground mt-1">
              {cat.items.length} items
            </p>
          </div>
        ))}
      </div>

      {/* 💡 Fun Fact Section */}
      <div className="bg-emerald-50 rounded-lg p-4 border">
        <p className="text-sm text-emerald-800 font-medium">💡 Did you know?</p>
        <p className="text-xs text-muted-foreground mt-1">
          Recycling just one old phone saves enough energy to power a laptop for
          44 hours!
        </p>
      </div>

      {/* 📚 Main Accordion Section */}
      <Accordion type="multiple" className="space-y-3">
        {filtered.map((cat: KnowledgeCategory) => (
          <AccordionItem
            key={cat.id}
            value={cat.id}
            className="border rounded-lg shadow-sm bg-gradient-to-r from-green-50 to-white"
          >
            <AccordionTrigger className="px-5 py-3 font-medium text-lg bg-green-100/70 hover:bg-green-200/60 transition-colors rounded-t-lg flex justify-between">
              <span>{cat.title}</span>
              <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full">
                {cat.items.length}
              </span>
            </AccordionTrigger>

            <AccordionContent>
              <div className="grid lg:grid-cols-2 gap-5 p-5">
                {cat.items.map((item: KnowledgeItem) => (
                  <Card
                    key={item.id}
                    className="overflow-hidden hover:shadow-lg hover:scale-[1.01] transition-transform border-green-100"
                  >
                    <CardHeader className="pb-2 bg-green-50/60">
                      <CardTitle className="text-base flex items-center gap-3">
                        {item.image && (
                          <img
                            src={item.image}
                            alt=""
                            className="h-9 w-9 rounded-lg border object-cover shadow-sm"
                          />
                        )}
                        {item.name}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-6 text-sm bg-white">
                      {/* Hazards */}
                      <section
                        aria-label="Hazards"
                        className="rounded-lg border p-4 bg-amber-50/40"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="h-4 w-4 text-amber-600" />
                          <h4 className="font-medium text-amber-800">
                            Hazards
                          </h4>
                        </div>
                        <ul className="grid gap-1 pl-4 list-disc text-muted-foreground">
                          {item.hazards.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </section>

                      {/* Recycling Steps */}
                      <section
                        aria-label="Recycling Process"
                        className="rounded-lg border p-4 bg-emerald-50/40"
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <Recycle className="h-4 w-4 text-emerald-600" />
                          <h4 className="font-medium text-emerald-800">
                            Recycling Process
                          </h4>
                        </div>
                        {item.recyclingSteps ? (
                          <div className="grid sm:grid-cols-2 gap-3">
                            {item.recyclingSteps.map(
                              (st: RecyclingStep, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-lg border bg-white shadow-sm"
                                >
                                  <img
                                    src={st.image}
                                    alt={`${item.name} step ${
                                      idx + 1
                                    }: ${st.title}`}
                                    className="h-24 w-full object-cover rounded-t-lg"
                                  />
                                  <div className="p-3">
                                    <p className="text-xs text-muted-foreground">
                                      Step {idx + 1}
                                    </p>
                                    <p className="font-medium flex items-center gap-2 text-emerald-700">
                                      <Wrench className="h-4 w-4" />
                                      {st.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {st.description}
                                    </p>
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        ) : (
                          <ul className="list-decimal pl-6 space-y-1 text-muted-foreground">
                            {item.recycling?.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        )}
                      </section>

                      {/* Guidelines */}
                      <section
                        aria-label="Disposal Guidelines"
                        className="rounded-lg border p-4 bg-sky-50/40"
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <Shield className="h-4 w-4 text-sky-700" />
                          <h4 className="font-medium text-sky-800">
                            Disposal Guidelines
                          </h4>
                        </div>
                        {item.guidelinesDo || item.guidelinesDont ? (
                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <p className="font-medium flex items-center gap-2 text-emerald-700">
                                <CheckCircle2 className="h-4 w-4" /> Do
                              </p>
                              <ul className="mt-2 list-disc pl-5 text-muted-foreground space-y-1">
                                {(item.guidelinesDo ?? []).map((s, i) => (
                                  <li key={i}>{s}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="font-medium flex items-center gap-2 text-rose-700">
                                <XCircle className="h-4 w-4" /> Don’t
                              </p>
                              <ul className="mt-2 list-disc pl-5 text-muted-foreground space-y-1">
                                {(item.guidelinesDont ?? []).map((s, i) => (
                                  <li key={i}>{s}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : (
                          <ul className="list-disc pl-5 text-muted-foreground">
                            {item.guidelines?.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        )}
                        <p className="mt-3 text-xs text-muted-foreground flex items-center gap-2">
                          <Trash2 className="h-3.5 w-3.5" />
                          Follow local regulations and use certified recycling
                          centers.
                        </p>
                      </section>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}

        {/* 🪶 Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-10">
            <img
              src="/empty-search.svg"
              alt="No results"
              className="mx-auto h-32 opacity-70"
            />
            <p className="text-muted-foreground mt-3 text-sm">
              No results found. Try another keyword.
            </p>
          </div>
        )}
      </Accordion>

      {/* 🌍 Footer */}
      <footer className="text-center text-xs text-muted-foreground mt-10 border-t pt-4">
        🌿 Together we can reduce e-waste and protect our planet.
      </footer>
    </div>
  )
}
