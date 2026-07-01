"use client"

import { Button } from "@/components/Common/Button"
import { Input } from "@/components/Common/Input"

export default function Login() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Decorative ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[420px] w-full z-10">
        <div className="overflow-hidden rounded-lg border border-border bg-surface/40 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl">
          <div className="px-6 py-10 sm:px-8">

            {/* Header */}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="h-11 w-11 rounded-base bg-input-bg border border-border flex items-center justify-center mb-4 shadow-inner">
                <svg className="h-6 w-6 text-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">Sign in to DevFlow</h1>
              <p className="mt-1.5 text-sm text-foreground-muted">
                Welcome back! Please enter your details.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <Input label="Email address" type="email" placeholder="name@company.com" required />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground-muted">Password</label>
                  <a href="#" className="text-xs font-medium text-foreground-muted hover:text-foreground transition-colors duration-150">
                    Forgot password?
                  </a>
                </div>
                <Input type="password" placeholder="••••••••" required />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-sm text-foreground-muted select-none cursor-pointer hover:text-foreground transition-colors duration-150">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded-sm border-border bg-input-bg/60 text-foreground focus:ring-4 focus:ring-primary/10 focus:ring-offset-0 transition-all duration-150 cursor-pointer accent-primary"
                  />
                  Remember me
                </label>
              </div>

              <Button type="submit" className="w-full justify-center mt-2" size="lg">
                Sign in
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-border/80 text-center text-sm text-foreground-muted">
              <p>
                Dont have an account?{" "}
                <a href="#" className="font-semibold text-foreground hover:underline underline-offset-4">
                  Sign up for free
                </a>
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}
