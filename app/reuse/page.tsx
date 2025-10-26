import { ReuseList } from "@/components/reuse/reuse-list"

export default function ReusePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Awareness Center</h1>
      <p className="text-muted-foreground">
        Explore three categories: Recyclable, Reuse, and DIY Projects—watch curated videos and open trusted website
        references to act responsibly before disposal.
      </p>
      <ReuseList />
    </div>
  )
}
