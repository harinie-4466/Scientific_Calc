import { ScientificCalculator } from "@/components/scientific-calculator"

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Scientific Calculator</h1>
          <p className="text-muted-foreground">
            Professional mathematical calculations for students, engineers, and scientists
          </p>
        </header>
        <ScientificCalculator />
      </div>
    </main>
  )
}
