import { SignupForm } from "@/components/auth/auth-forms"

export default function SignupPage() {
  return (
    <div className="max-w-md mx-auto">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold">Join E‑Waste Guide</h1>
        <p className="text-sm text-muted-foreground">Create your account to access the full experience.</p>
      </div>
      <SignupForm />
    </div>
  )
}
