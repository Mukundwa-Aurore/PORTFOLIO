"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const uiUxDesigns = [
  {
    id: 1,
    title: "Figma Exploration 1",
    description:
      "Random UI/UX exploration created in Figma to practice layout, spacing, and visual hierarchy.",
    figmaUrl:
      "https://www.figma.com/design/nZHayHoDdpqakci1Mszwx8/Untitled?t=NDoY6jw5Yf2GPSQ0-1",
  },
  {
    id: 2,
    title: "Figma Exploration 2",
    description:
      "Another experiment in Figma focusing on colors, typography, and interface structure.",
    figmaUrl:
      "https://www.figma.com/design/nZHayHoDdpqakci1Mszwx8/Untitled?t=NDoY6jw5Yf2GPSQ0-1",
  },
]

export default function UiUxPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />

      <main className="mx-auto max-w-7xl px-6 pt-32 pb-24">
        <div className="mb-16 animate-fade-in-up">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance lg:text-5xl">
            <span className="text-foreground">UI/UX</span> <span className="text-primary">Designs</span>
          </h1>
          <p className="text-lg text-foreground/70 text-pretty">
            A selection of interface designs created in Figma, showcasing my approach to layouts, typography, and
            interaction-focused visual design.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {uiUxDesigns.map((design, index) => (
            <Card
              key={design.id}
              className={`group flex flex-col overflow-hidden border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 transition-all hover:scale-105 animate-fade-in-up delay-${
                (index + 1) * 100
              }`}
            >
              <CardHeader>
                <CardTitle className="text-xl text-primary group-hover:text-primary/90 transition-colors flex items-start justify-between">
                  <span>{design.title}</span>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">Figma</span>
                </CardTitle>
                <CardDescription className="leading-relaxed text-foreground/70">
                  {design.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1" />
              <CardFooter>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="flex-1 border-primary/30 hover:bg-primary/10 hover:border-primary bg-transparent"
                >
                  <a href={design.figmaUrl} target="_blank" rel="noopener noreferrer">
                    View in Figma
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
