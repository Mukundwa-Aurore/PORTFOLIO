"use client"

import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { Scissors, Code2, Lightbulb, Rocket } from "lucide-react"

export default function StoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />

      <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        <div className="space-y-12">
          {/* Hero + Image */}
          <div className="grid gap-10 items-center animate-fade-in-up md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="text-left md:text-left">
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance lg:text-5xl">
                <span className="text-foreground">From Paper Shapes to</span>{" "}
                <span className="text-primary animate-glow">Programming Logic</span>
              </h1>
              <p className="text-xl text-foreground/70 text-pretty">A personal journey into software</p>
            </div>
            <div className="relative mx-auto h-64 w-full max-w-sm overflow-hidden rounded-2xl border border-primary/30 bg-primary/5 shadow-lg">
              <Image
                src="/image-leftside-mystory.jpg"
                alt="Collage representing my personal journey into software development"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-12 mt-16">
            {/* Childhood */}
            <div className="group relative animate-fade-in-up delay-100">
              <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-primary to-primary/20 rounded-full" />
              <div className="pl-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 group-hover:scale-110 transition-transform">
                    <Scissors className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">The Beginning: Paper & Patterns</h2>
                </div>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p>
                    Long before I ever wrote a line of code, I was already designing. As a child, I spent hours cutting
                    paper into the smallest pieces imaginable, arranging them into patterns, shapes, and imaginary
                    structures. While others saw scattered scraps, I saw possibilities.
                  </p>
                  <p>
                    I wasn't just playing—I was experimenting, building, and redesigning. Without realizing it, I was
                    training my mind to break things down, rearrange them, and create something new from simple
                    elements. That early fascination with design became my first encounter with problem-solving.
                  </p>
                </div>
              </div>
            </div>

            {/* Discovery */}
            <div className="group relative animate-fade-in-up delay-200">
              <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-primary to-primary/20 rounded-full" />
              <div className="pl-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 group-hover:scale-110 transition-transform">
                    <Lightbulb className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">The Discovery: Age Fourteen</h2>
                </div>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p>
                    At fourteen, my curiosity evolved. I began to wonder what else I could build—beyond paper, beyond
                    physical materials. I was introduced to technology and discovered that screens could become
                    canvases, and logic could replace scissors.
                  </p>
                  <p>
                    Coding felt familiar in an unexpected way. Just like cutting paper into pieces, programming required
                    breaking big ideas into smaller parts, organizing them, and carefully putting them back together to
                    create something meaningful.
                  </p>
                </div>
              </div>
            </div>

            {/* Fascination */}
            <div className="group relative animate-fade-in-up delay-300">
              <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-primary to-primary/20 rounded-full" />
              <div className="pl-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 group-hover:scale-110 transition-transform">
                    <Code2 className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">The Fascination: Control & Creation</h2>
                </div>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p>
                    What fascinated me most was control—the ability to tell a system exactly what to do and watch it
                    respond. A few lines of code could transform an idea into a working solution. Mistakes weren't
                    failures; they were invitations to improve.
                  </p>
                  <p>
                    Every error taught me how to think better, structure smarter, and design more efficiently. Through
                    continued practice in programming, problem-solving, and logical thinking, I discovered that coding
                    allows me to build, experiment, and continuously improve.
                  </p>
                </div>
              </div>
            </div>

            {/* Today */}
            <div className="group relative animate-fade-in-up delay-400">
              <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-primary to-primary/20 rounded-full" />
              <div className="pl-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 group-hover:scale-110 transition-transform">
                    <Rocket className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary">Today: The Journey Continues</h2>
                </div>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p>
                    What started as childhood curiosity matured into a disciplined passion for software development.
                    Programming gave me a voice—a way to turn imagination into impact. Today, software programming is
                    more than a skill to me; it is a tool for innovation, expression, and change.
                  </p>
                  <p className="text-lg font-medium text-primary/90">
                    From paper designs on the floor to digital solutions on a screen, my journey has always been about
                    creating—and coding is where that journey found its true language.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 rounded-xl border border-primary/30 bg-primary/5 backdrop-blur-sm p-8 text-center animate-fade-in-up delay-500">
            <h3 className="text-2xl font-bold mb-4 text-primary">Want to know more?</h3>
            <p className="text-foreground/70 mb-6">
              Explore my projects to see how this journey translates into real, working software.
            </p>
            <a
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-background font-medium hover:bg-primary/90 transition-colors"
            >
              View My Projects
              <Rocket className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
