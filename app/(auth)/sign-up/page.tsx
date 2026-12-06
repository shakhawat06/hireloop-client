"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ShieldCheck,
  Search,
  Building2,
  Check,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signUp } from "@/lib/auth-client"
import { strict } from "assert"
import { string } from "better-auth"

const roles = [
  {
    value: "seeker",
    title: "Job Seeker",
    description: "Find jobs and build your career.",
    icon: Search,
  },
  {
    value: "recruiter",
    title: "Recruiter",
    description: "Post jobs and hire talented people.",
    icon: Building2,
  },
  {
    value: "admin",
    title: "Admin",
    description: "Manage and monitor the platform.",
    icon: ShieldCheck,
  },
]

export default function SignuUPage() {
  const [role, setRole] = useState("seeker")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    const userData = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || ""),
      role,
    }

    try {
      setLoading(true)
      const { data } = await signUp.email({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role,
        callbackURL: "/",
      })
      console.log("Signup data:", data)
    } catch (error) {
      console.error("Signup error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08090d] px-4 py-12 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none absolute top-20 -left-40 h-96 w-96 rounded-full bg-[#6255ff]/20 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#6255ff]/15 blur-[130px]" />

      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative z-10 w-full max-w-lg">
        {/* Logo */}
        <Link href="/" className="mb-7 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6255ff] shadow-lg shadow-[#6255ff]/30">
            <BriefcaseBusiness className="h-5 w-5" />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            Hire<span className="text-[#766aff]">Loop</span>
          </span>
        </Link>

        {/* Signup Card */}
        <div className="rounded-2xl border border-white/10 bg-[#14151c]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          {/* Heading */}
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Create your account
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Join HireLoop and discover new opportunities.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            {/* User Role */}
            <div className="space-y-3">
              <Label className="text-gray-300">Choose your account type</Label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {roles.map((item) => {
                  const Icon = item.icon
                  const selected = role === item.value

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setRole(item.value)}
                      aria-pressed={selected}
                      className={`relative flex flex-col items-center rounded-xl border p-4 text-center transition-all duration-200 ${
                        selected
                          ? "border-[#6255ff] bg-[#6255ff]/10 shadow-[0_0_20px_rgba(98,85,255,0.12)]"
                          : "bg-white/0.03 hover:bg-white/0.06 border-white/10 hover:border-white/30"
                      }`}
                    >
                      {selected && (
                        <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#6255ff]">
                          <Check className="h-3 w-3" />
                        </span>
                      )}

                      <Icon
                        className={`mb-3 h-6 w-6 ${
                          selected ? "text-[#8b80ff]" : "text-gray-400"
                        }`}
                      />

                      <span className="text-sm font-semibold">
                        {item.title}
                      </span>

                      <span className="mt-1 text-[11px] leading-4 text-gray-500">
                        {item.description}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-300">
                Full Name
              </Label>

              <div className="relative">
                <User className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />

                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="bg-white/0.04 h-11 border-white/10 pl-10 text-white placeholder:text-gray-500 focus-visible:border-[#6255ff] focus-visible:ring-[#6255ff]/30"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-300">
                Email Address
              </Label>

              <div className="relative">
                <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="bg-white/0.04 h-11 border-white/10 pl-10 text-white placeholder:text-gray-500 focus-visible:border-[#6255ff] focus-visible:ring-[#6255ff]/30"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">
                Password
              </Label>

              <div className="relative">
                <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />

                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="bg-white/0.04 h-11 border-white/10 pr-11 pl-10 text-white placeholder:text-gray-500 focus-visible:border-[#6255ff] focus-visible:ring-[#6255ff]/30"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              <p className="text-xs text-gray-500">
                Use at least 8 characters for your password.
              </p>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                id="terms"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 shrink-0 accent-[#6255ff]"
              />

              <label
                htmlFor="terms"
                className="cursor-pointer text-xs leading-5 text-gray-400"
              >
                I agree to the{" "}
                <Link href="/terms" className="text-[#9187ff] hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-[#9187ff] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="group h-11 w-full bg-[#6255ff] font-medium text-white shadow-lg shadow-[#6255ff]/20 transition hover:bg-[#5144ed]"
            >
              {loading ? "Creating account..." : "Create Account"}

              {!loading && (
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              )}
            </Button>
          </form>

          {/* Sign In */}
          <div className="mt-7 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-[#9187ff] transition hover:text-white"
            >
              Sign in
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} HireLoop. All rights reserved.
        </p>
      </div>
    </main>
  )
}
