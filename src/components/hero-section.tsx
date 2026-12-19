import { ArrowRight, BookOpen, Braces, Layers3, Server } from "lucide-react"
import { Link } from "react-router-dom"

const phases = [
  { number: "01", title: "React fundamentals", text: "Learn components, JSX, props, state, events, hooks, and routing.", icon: Braces, tag: "Build your foundation" },
  { number: "02", title: "shadcn/ui", text: "Set up Tailwind CSS and compose buttons, inputs, forms, and cards.", icon: Layers3, tag: "Design with components" },
  { number: "03", title: "Build the frontend", text: "Create home, login, and signup pages with useful form validation.", icon: BookOpen, tag: "Make it interactive" },
  { number: "04", title: "Python + FastAPI", text: "Connect API endpoints, HTTP methods, request bodies, responses, and validation.", icon: Server, tag: "Connect the backend" },
]

export function HeroSection() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-20">
      <nav className="flex h-20 items-center justify-between border-b border-border/70">
        <Link className="flex items-center gap-2 font-semibold tracking-tight" to="/"><span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">L</span> LearnStack</Link>
        <div className="flex items-center gap-3"><Link className="text-sm text-muted-foreground hover:text-foreground" to="/login">Sign in</Link><Link className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90" to="/signup">Get started</Link></div>
      </nav>
      <section className="grid gap-12 py-16 md:grid-cols-[1.05fr_.95fr] md:items-center md:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"><span className="size-2 rounded-full bg-emerald-500" /> A practical path from UI to API</div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">Learn by building <span className="text-primary/65">the whole stack.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">A hands-on path through React, thoughtful interfaces, form validation, and your first Python API.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90" to="/signup">Start learning <ArrowRight className="size-4" /></Link><a className="rounded-lg border border-border px-5 py-3 text-sm font-medium hover:bg-muted" href="#curriculum">Explore the phases</a></div>
          <p className="mt-5 text-xs text-muted-foreground">Four focused phases · Learn at your own pace</p>
        </div>
        <div className="relative rounded-3xl border border-border bg-card p-5 shadow-xl shadow-black/5 md:p-7">
          <div className="mb-6 flex items-center justify-between"><div><p className="text-xs font-medium uppercase tracking-[.18em] text-muted-foreground">Your learning path</p><h2 className="mt-1 text-xl font-semibold">Full-stack foundations</h2></div><span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">4 phases</span></div>
          <div className="space-y-3">{phases.map((phase, index) => <div key={phase.number} className="flex items-center gap-4 rounded-2xl border border-border/70 p-4"><div className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary"><phase.icon className="size-5" /></div><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><p className="font-medium">{phase.title}</p><span className="text-xs text-muted-foreground">{phase.number}</span></div><p className="mt-1 truncate text-xs text-muted-foreground">{index === 0 ? "Start here · Components, state, hooks" : phase.tag}</p></div></div>)}</div>
          <div className="mt-5 rounded-xl bg-muted/70 px-4 py-3 text-sm text-muted-foreground"><span className="font-medium text-foreground">Project goal:</span> build a validated sign-up flow backed by a real API.</div>
        </div>
      </section>
      <section id="curriculum" className="scroll-mt-8 border-t border-border/70 pt-12">
        <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-muted-foreground">The curriculum</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Four phases, one real project</h2></div><span className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex"><BookOpen className="size-4" /> Learn at your own pace</span></div>
        <div className="grid gap-4 sm:grid-cols-2">{phases.map((phase) => <article key={phase.number} className="rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-muted/40"><div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-[.16em] text-muted-foreground">PHASE {phase.number}</span><phase.icon className="size-5 text-muted-foreground" /></div><h3 className="mt-5 text-lg font-semibold">{phase.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{phase.text}</p></article>)}</div>
      </section>
      <footer className="mt-16 border-t border-border/70 pt-6 text-xs text-muted-foreground">LearnStack · A practical React and FastAPI learning project</footer>
    </main>
  )
}
