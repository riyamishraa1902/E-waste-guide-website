"use client"

import { useEffect, useState } from "react"
import type React from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { getCurrentUser } from "@/lib/client-auth"

type PickupRequest = {
  id: string
  userEmail: string
  name: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  deviceType: string
  quantityRange: string
  description?: string
  preferredDate?: string
  photos?: string[]
  agree?: boolean
  status?: "confirmed"
  createdAt: string
}

const DEVICE_TYPES = [
  "Laptop",
  "Smartphone",
  "Printer",
  "Television",
  "Refrigerator",
  "Washing Machine",
  "Air Conditioner",
  "Small Appliance",
]

const QTY_RANGES = ["1–5", "6–10", "11–20", "21+"]

export function PickupForm() {
  const { toast } = useToast()
  const [user, setUser] = useState<{ email: string; name?: string } | null>(null)

  // form state
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [street, setStreet] = useState("")
  const [city, setCity] = useState("")
  const [state, setState] = useState("")
  const [zip, setZip] = useState("")
  const [deviceType, setDeviceType] = useState<string>("")
  const [quantityRange, setQuantityRange] = useState<string>("")
  const [description, setDescription] = useState("")
  const [preferredDate, setPreferredDate] = useState<string>("")
  const [agree, setAgree] = useState(false)
  const [photos, setPhotos] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [requests, setRequests] = useState<PickupRequest[]>([])
  const [lastSubmitted, setLastSubmitted] = useState<PickupRequest | null>(null)

  useEffect(() => {
    setUser(getCurrentUser())
    try {
      const raw = localStorage.getItem("ew_pickup_requests_v2")
      setRequests(raw ? JSON.parse(raw) : [])
    } catch {
      setRequests([])
    }
  }, [])

  const canSubmit =
    !!user &&
    (name.length > 0 || user?.name) &&
    /^(\+?\d[\d\s-]{7,})$/.test(phone || "") &&
    street.length > 0 &&
    city.length > 0 &&
    state.length > 0 &&
    zip.length > 0 &&
    deviceType.length > 0 &&
    quantityRange.length > 0 &&
    agree

  if (!user) {
    return (
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Login Required</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          Please log in or create an account to submit a pickup request.
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button asChild>
            <a href="/login">Log in</a>
          </Button>
          <Button variant="secondary" asChild>
            <a href="/signup">Sign up</a>
          </Button>
        </CardFooter>
      </Card>
    )
  }

  const onFiles = async (fileList: FileList) => {
    const files = Array.from(fileList).slice(0, 5)
    const readers = await Promise.all(
      files.map(
        (f) =>
          new Promise<string | null>((resolve) => {
            if (f.size > 10 * 1024 * 1024) return resolve(null)
            const r = new FileReader()
            r.onload = () => resolve(r.result as string)
            r.readAsDataURL(f)
          }),
      ),
    )
    const newPhotos = readers.filter((x): x is string => Boolean(x))
    setPhotos((prev) => [...prev, ...newPhotos].slice(0, 5))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) {
      toast({ title: "Please complete all required fields correctly.", variant: "destructive" })
      return
    }
    setSubmitting(true)

    const req: PickupRequest = {
      id: crypto.randomUUID(),
      userEmail: user.email,
      name: name || user.name || "Anonymous",
      phone,
      address: { street, city, state, zip },
      deviceType,
      quantityRange,
      description: description || undefined,
      preferredDate: preferredDate || undefined,
      photos: photos.length ? photos : undefined,
      agree,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    }

    const next = [req, ...requests]
    localStorage.setItem("ew_pickup_requests_v2", JSON.stringify(next))
    setRequests(next)
    setLastSubmitted(req)

    // reset form
    setName("")
    setStreet("")
    setCity("")
    setState("")
    setZip("")
    setDeviceType("")
    setQuantityRange("")
    setDescription("")
    setPreferredDate("")
    setPhotos([])
    setAgree(false)
    setSubmitting(false)

    toast({
      title: "Pickup confirmed!",
      description: "Message sent successfully. We'll contact you soon for collection.",
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Form Card */}
      <Card className="border-emerald-200 shadow-sm">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-xl">
          <CardTitle className="text-emerald-900">Schedule Pickup</CardTitle>
          <p className="text-sm text-emerald-700">
            Certified partners collect and recycle responsibly. Provide details below.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            {/* Name & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Contact number</Label>
                <Input
                  id="phone"
                  inputMode="tel"
                  placeholder="+1 555 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label htmlFor="street">Street address</Label>
              <Input
                id="street"
                placeholder="123 Green Technology Blvd"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" value={state} onChange={(e) => setState(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">ZIP</Label>
                <Input id="zip" value={zip} onChange={(e) => setZip(e.target.value)} required />
              </div>
            </div>

            {/* Device & Quantity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Device type</Label>
                <Select value={deviceType} onValueChange={setDeviceType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select device" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEVICE_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Quantity range</Label>
                <Select value={quantityRange} onValueChange={setQuantityRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select quantity" />
                  </SelectTrigger>
                  <SelectContent>
                    {QTY_RANGES.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Date & Photos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Preferred date</Label>
                <Input id="date" type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="photos">Upload photos (optional)</Label>
                <Input
                  id="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => e.target.files && onFiles(e.target.files)}
                />
              </div>
            </div>

            {photos.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {photos.map((src, i) => (
                  <img
                    key={i}
                    src={src || "/placeholder.svg"}
                    alt={`Selected photo ${i + 1}`}
                    className="h-24 w-full object-cover rounded-md border"
                  />
                ))}
              </div>
            )}

            {/* Additional details */}
            <div className="space-y-2">
              <Label htmlFor="desc">Additional details (optional)</Label>
              <Textarea
                id="desc"
                placeholder="Condition, access instructions, special handling..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Agreement */}
            <div className="flex items-start gap-2">
              <input id="agree" type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <label htmlFor="agree" className="text-sm text-muted-foreground">
                I agree that items will be handled by a certified e-waste agency and I have removed personal data.
              </label>
            </div>

            <Button
              type="submit"
              disabled={submitting || !canSubmit}
              className="w-full bg-emerald-600 hover:bg-emerald-700"
            >
              {submitting ? "Submitting..." : "Schedule Pickup"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Recent Requests */}
      <Card className="border-emerald-200 shadow-sm">
        <CardHeader className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-t-xl">
          <CardTitle className="text-emerald-900">Recent Requests</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {lastSubmitted ? (
            <div className="rounded-md border border-emerald-200 p-3 bg-emerald-50/40">
              <p className="font-medium text-emerald-800">✅ Confirmed</p>
              <p className="text-xs text-muted-foreground">{new Date(lastSubmitted.createdAt).toLocaleString()}</p>
              <p className="mt-2 text-sm">
                {lastSubmitted.deviceType} • {lastSubmitted.quantityRange}
              </p>
              <p className="text-sm">
                {lastSubmitted.address.street}, {lastSubmitted.address.city}, {lastSubmitted.address.state}{" "}
                {lastSubmitted.address.zip}
              </p>
              {lastSubmitted.photos?.length && (
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {lastSubmitted.photos.map((src, i) => (
                    <img
                      key={i}
                      src={src || "/placeholder.svg"}
                      alt={`Uploaded ${i + 1}`}
                      className="h-16 w-full object-cover rounded-md border"
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Submit the form to see confirmation here.</p>
          )}

          {requests.length === 0 ? (
            <p className="text-sm text-muted-foreground">No requests yet.</p>
          ) : (
            <ul className="space-y-3">
              {requests.map((r) => (
                <li key={r.id} className="border rounded-md p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        {r.deviceType} • {r.quantityRange} • {r.status?.toUpperCase() || "CONFIRMED"}
                      </p>
                      <p className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleString()}</p>
                    </div>
                    {r.photos?.[0] && (
                      <img
                        src={r.photos[0] || "/placeholder.svg"}
                        alt="Uploaded e-waste"
                        className="h-14 w-20 object-cover rounded-md border"
                      />
                    )}
                  </div>
                  {r.description && <p className="text-sm mt-2">{r.description}</p>}
                  <p className="text-xs text-muted-foreground mt-1">
                    {r.address.street}, {r.address.city}, {r.address.state} {r.address.zip}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
