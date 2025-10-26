"use client"

import type React from "react"
import { UserIcon } from "lucide-react"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getCurrentUser, logout } from "@/lib/client-auth"

export function Navbar() {
  const pathname = usePathname()
  const [user, setUser] = useState<{ email: string; name?: string } | null>(null)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [pathname])

  useEffect(() => {
    const handler = () => setUser(getCurrentUser())
    if (typeof window !== "undefined") {
      window.addEventListener("ew:auth", handler)
      window.addEventListener("storage", handler)
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("ew:auth", handler)
        window.removeEventListener("storage", handler)
      }
    }
  }, [])

  return (
    <nav className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-semibold flex items-center gap-2">
            <span aria-hidden className="inline-block size-3 rounded-full bg-primary" />
            <span className="leading-tight">
              E‑Waste Guide
              <span className="block text-xs font-normal text-muted-foreground">Sustainable Disposal</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-4 text-sm">
            <NavLink href="/knowledge" active={pathname === "/knowledge"}>
              Knowledge Hub
            </NavLink>
            <NavLink href="/pickup" active={pathname === "/pickup"}>
              Pickup Request
            </NavLink>
            <NavLink href="/reuse" active={pathname === "/reuse"}>
              Awareness
            </NavLink>
            <NavLink href="/about" active={pathname === "/about"}>
              About
            </NavLink>
            <NavLink href="/contact" active={pathname === "/contact"}>
              Contact
            </NavLink>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground hidden sm:flex items-center gap-1">
                <UserIcon className="size-4" aria-hidden />
                Hi, {user.name ? user.name.split(" ")[0] : user.email}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  logout()
                  setUser(null)
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/signup">Sign up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "px-2 py-1 rounded-md transition-colors",
        active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
    >
      {children}
    </Link>
  )
}
