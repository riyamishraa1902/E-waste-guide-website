"use client"

type User = { email: string; password: string; name?: string }
const USERS_KEY = "ew_users"
const SESSION_KEY = "ew_session"

function readUsers(): User[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? (JSON.parse(raw) as User[]) : []
  } catch {
    return []
  }
}

function writeUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function registerUser(user: User): { ok: boolean; error?: string } {
  const users = readUsers()
  if (users.some((u) => u.email === user.email)) {
    return { ok: false, error: "Email already registered" }
  }
  users.push(user)
  writeUsers(users)
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: user.email, name: user.name }))
  console.log("[v0] Registered user:", user.email)
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("ew:auth"))
  return { ok: true }
}

export function loginUser(email: string, password: string): { ok: boolean; error?: string } {
  const users = readUsers()
  const found = users.find((u) => u.email === email && u.password === password)
  if (!found) return { ok: false, error: "Invalid email or password" }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: found.email, name: found.name }))
  console.log("[v0] Logged in:", email)
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("ew:auth"))
  return { ok: true }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
  console.log("[v0] Logged out")
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("ew:auth"))
}

export function getCurrentUser(): { email: string; name?: string } | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}
