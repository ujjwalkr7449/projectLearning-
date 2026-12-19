import { Link, Route, Routes } from "react-router-dom"

import { HeroSection } from "@/components/hero-section"
import { LoginForm } from "@/components/login-form"
import { SignupForm } from "@/components/signup-form"

function AuthPage({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-muted/40 px-5 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 font-semibold"><span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">L</span> LearnStack</Link>
        {children}
        <p className="mt-6 text-center text-xs text-muted-foreground">A practical path from React basics to your first API.</p>
      </div>
    </main>
  )
}

function NotFound() {
  return <main className="grid min-h-screen place-items-center p-6 text-center"><div><p className="text-sm text-muted-foreground">404 · Page not found</p><h1 className="mt-2 text-3xl font-semibold">That page doesn’t exist.</h1><Link className="mt-5 inline-block underline underline-offset-4" to="/">Back to the learning path</Link></div></main>
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HeroSection />} />
      <Route path="/login" element={<AuthPage><LoginForm /></AuthPage>} />
      <Route path="/signup" element={<AuthPage><SignupForm /></AuthPage>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
