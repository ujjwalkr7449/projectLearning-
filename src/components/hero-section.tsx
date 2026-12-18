
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
} from "@/components/ui/card"

export function HeroSection({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "flex min-h-screen items-center justify-center bg-muted/40 px-6 py-16",
        className
      )}
      {...props}
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">

        {/* Hero Content */}
        <div className="flex flex-col items-start gap-6">
          <span className="rounded-full border bg-background px-4 py-2 text-sm font-medium">
            ✨ Introducing Our Platform
          </span>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Build Your Future
            <span className="block text-primary">
              With Confidence.
            </span>
          </h1>

          <p className="max-w-lg text-lg leading-8 text-muted-foreground">
            Everything you need to bring your ideas to life.
            Discover powerful tools, improve productivity,
            and build something extraordinary.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg">
              Get Started
            </Button>

            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>

          <div className="mt-4 flex items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold">10K+</h3>
              <p className="text-sm text-muted-foreground">
                Active Users
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">99%</h3>
              <p className="text-sm text-muted-foreground">
                Satisfaction
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">24/7</h3>
              <p className="text-sm text-muted-foreground">
                Support
              </p>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <Card className="overflow-hidden border shadow-xl">
          <CardContent className="p-3">
            <div className="flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 via-primary/5 to-muted">
              <div className="space-y-4 text-center">
                <div className="text-8xl">🚀</div>
                <h2 className="text-2xl font-bold">
                  Start Building
                </h2>
                <p className="text-muted-foreground">
                  Turn your ideas into reality.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </section>
  )
}
