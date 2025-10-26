export type Agency = {
  id: string
  name: string
  city: string
  phone: string
  website?: string
  certifications: string[]
}

export const AGENCIES: Agency[] = [
  {
    id: "eco-recycle-01",
    name: "EcoRecycle Services",
    city: "Mumbai",
    phone: "+91 22 1234 5678",
    website: "https://example.com/ecorecycle",
    certifications: ["CPCB", "R2 (example)"],
  },
  {
    id: "green-tech-02",
    name: "GreenTech E‑Waste",
    city: "Delhi",
    phone: "+91 11 9876 5432",
    website: "https://example.com/greentech",
    certifications: ["CPCB"],
  },
  {
    id: "safe-dispose-03",
    name: "SafeDispose Solutions",
    city: "Bengaluru",
    phone: "+91 80 4455 6677",
    certifications: ["CPCB", "ISO 14001"],
  },
]
