"use client"

import { REUSE_ITEMS, type ReuseItem } from "./data"
import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Recycle, RefreshCw, Hammer, Plus } from "lucide-react"

const CATS = [
  { id: "recyclable", label: "Recyclable", icon: Recycle },
  { id: "reuse", label: "Reuse", icon: RefreshCw },
  { id: "diy", label: "DIY Projects", icon: Hammer },
] as const

export function ReuseList() {
  const [q, setQ] = useState("")
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("recyclable")
  const [items, setItems] = useState<ReuseItem[]>(REUSE_ITEMS)
  const [newItem, setNewItem] = useState({
    title: "",
    url: "",
    source: "blog" as "video" | "blog" | "guide",
    description: "",
    category: "recyclable" as "recyclable" | "reuse" | "diy",
  })

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    const base = items.filter((i) => i.category === cat)
    if (!s) return base
    return base.filter(
      (i) =>
        i.title.toLowerCase().includes(s) ||
        (i.description || "").toLowerCase().includes(s)
    )
  }, [q, cat, items])

  const handleAddItem = () => {
    if (!newItem.title || !newItem.url) return
    const id = newItem.title.toLowerCase().replace(/\s+/g, "-")
    setItems((prev) => [...prev, { ...newItem, id }])
    setNewItem({
      title: "",
      url: "",
      source: "blog",
      description: "",
      category: "recyclable",
    })
  }

  return (
    <div className="space-y-6">
      {/* Add new item */}
      <Card className="bg-gradient-to-r from-green-100 to-blue-100 p-4 border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add New Resource
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Input
            placeholder="Title"
            value={newItem.title}
            onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
          />
          <Input
            placeholder="URL"
            value={newItem.url}
            onChange={(e) => setNewItem({ ...newItem, url: e.target.value })}
          />
          <Input
            placeholder="Description"
            value={newItem.description}
            onChange={(e) =>
              setNewItem({ ...newItem, description: e.target.value })
            }
          />
          <div className="flex gap-2 flex-wrap">
            <select
              value={newItem.source}
              onChange={(e) =>
                setNewItem({ ...newItem, source: e.target.value as any })
              }
              className="border rounded px-2 py-1"
            >
              <option value="blog">Blog/Guide</option>
              <option value="video">Video</option>
              <option value="guide">Guide</option>
            </select>
            <select
              value={newItem.category}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value as any })
              }
              className="border rounded px-2 py-1"
            >
              {CATS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <Button onClick={handleAddItem} className="flex items-center gap-1">
              <Plus className="w-4 h-4" /> Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Category switcher + Search */}
      <div className="flex flex-wrap items-center gap-2">
        {CATS.map(({ id, label, icon: Icon }) => {
          const active = cat === id
          return (
            <Button
              key={id}
              variant={active ? "default" : "outline"}
              size="sm"
              aria-pressed={active}
              onClick={() => setCat(id)}
              className={`flex items-center gap-2 ${
                active ? "bg-gradient-to-r from-green-300 to-blue-300 text-white" : ""
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Button>
          )
        })}
        <div className="ms-auto w-full sm:w-72">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search resources..."
            aria-label="Search awareness resources"
          />
        </div>
      </div>

      {/* List */}
      <div className="grid md:grid-cols-3 gap-4">
        {filtered.map((i: ReuseItem) => (
          <Card
            key={i.id}
            className="hover:shadow-xl transition-shadow border border-gray-200 rounded-lg"
          >
            <CardHeader>
              <CardTitle className="text-base font-semibold">{i.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              {i.source === "video" ? (
                <AspectRatio ratio={16 / 9}>
                  <iframe
                    src={i.url}
                    title={i.title}
                    className="w-full h-full rounded-md border"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </AspectRatio>
              ) : (
                <Link
                  className="underline text-blue-600 hover:text-blue-800"
                  href={i.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open reference website
                </Link>
              )}
              {i.description && <p>{i.description}</p>}
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No results found for this category. Try another keyword.
        </p>
      )}
    </div>
  )
}
