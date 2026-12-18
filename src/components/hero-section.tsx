
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function HeroSection({
  className,
  ...props
}: React.ComponentProps<"section">) {
  const navigate = useNavigate()

  return (
    <section
      className={cn(
        "min-h-screen bg-background",
        className
      )}
      {...props}
    >
      {/* Navbar */}
      <nav className="flex items-center justify-between border-b px-6 py-4 md:px-12">
        <h2 className="text-2xl font-bold">MyWebsite</h2>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>

          <Button onClick={() => navigate("/signup")}>
            Sign Up
          </Button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 rounded-full border px-4 py-2 text-sm">
          ✨ Welcome to our platform
        </span>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
          Build Your Future
          <span className="block text-primary">
            With Confidence.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Discover powerful tools, improve productivity,
          and turn your ideas into reality.
        </p>

        <div className="mt-8 flex gap-4">
          <Button
            size="lg"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </Button>
        </div>
      </div>
    </section>
  )
}
