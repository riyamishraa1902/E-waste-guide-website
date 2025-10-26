import { LoginForm } from "@/components/auth/auth-forms"

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="text-sm text-muted-foreground">Log in to continue learning and schedule pickups.</p>
      </div>
      <LoginForm />
    </div>
  )
}
