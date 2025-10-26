"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { loginUser, registerUser } from "@/lib/client-auth"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Leaf } from "lucide-react"

export function LoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast({ title: "Missing details", description: "Please enter your email and password.", variant: "destructive" })
      return
    }
    setLoading(true)
    const res = loginUser(email.trim(), password)
    setLoading(false)
    if (!res.ok) {
      toast({ title: "Login failed", description: res.error, variant: "destructive" })
      return
    }
    toast({ title: "Welcome back!", description: "Logged in successfully." })
    router.push("/")
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mx-auto size-10 grid place-items-center rounded-full bg-primary/10 text-primary">
          <Leaf className="size-5" aria-hidden />
        </div>
        <CardTitle className="mt-2">Log in</CardTitle>
        <p className="text-sm text-muted-foreground">Access your account to request pickups and track learning.</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={show ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-describedby="pw-hint"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            <p id="pw-hint" className="text-xs text-muted-foreground">
              Use at least 6 characters.
            </p>
          </div>
          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Logging in..." : "Log in"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground justify-center">
        Don&apos;t have an account?&nbsp;
        <Link className="underline" href="/signup">
          Sign up
        </Link>
      </CardFooter>
    </Card>
  )
}

export function SignupForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      toast({ title: "Name required", description: "Please enter your full name.", variant: "destructive" })
      return
    }
    if (password.length < 6) {
      toast({ title: "Weak password", description: "Use at least 6 characters.", variant: "destructive" })
      return
    }
    if (password !== confirm) {
      toast({
        title: "Passwords do not match",
        description: "Please re-enter the same password.",
        variant: "destructive",
      })
      return
    }
    setLoading(true)
    const res = registerUser({ name: name.trim(), email: email.trim(), password })
    setLoading(false)
    if (!res.ok) {
      toast({ title: "Sign up failed", description: res.error, variant: "destructive" })
      return
    }
    toast({ title: "Account created", description: "Welcome!" })
    router.push("/")
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mx-auto size-10 grid place-items-center rounded-full bg-primary/10 text-primary">
          <Leaf className="size-5" aria-hidden />
        </div>
        <CardTitle className="mt-2">Create your account</CardTitle>
        <p className="text-sm text-muted-foreground">Start learning, reusing, and recycling e‑waste responsibly.</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={show ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm">Confirm password</Label>
            <Input
              id="confirm"
              type={show ? "text" : "password"}
              required
              minLength={6}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>
          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Creating..." : "Create account"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground justify-center">
        Already have an account?&nbsp;
        <Link className="underline" href="/login">
          Log in
        </Link>
      </CardFooter>
    </Card>
  )
}
