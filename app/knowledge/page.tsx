import { KnowledgeExplorer } from "@/components/knowledge/knowledge-explorer"

export default function KnowledgePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Knowledge Hub</h1>
      <p className="text-muted-foreground">
        Explore hazards, visual 5‑step recycling flows with images, and clear Do/Don’t disposal guidelines for each
        category.
      </p>
      <KnowledgeExplorer />
    </div>
  )
}
