"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const projects = [
  {
    id: 1,
    title: "Syntok - Sign Language Translator",
    description:
      "An innovative application that translates sign language gestures into text and speech, making communication more accessible for the deaf and hard-of-hearing community.",
    tags: ["Machine Learning", "Computer Vision", "Accessibility", "React"],
    githubUrl: "https://github.com/Mukundwa-Aurore",
    featured: true,
  },
  {
    id: 2,
    title: "SmartSo - Smart Solar Tracker",
    description:
      "IoT-based solar panel tracking system that optimizes energy collection by automatically adjusting panel orientation based on sun position throughout the day.",
    tags: ["IoT", "Arduino", "Sensors", "Energy"],
    githubUrl: "https://github.com/Mukundwa-Aurore",
    featured: true,
  },
  {
    id: 3,
    title: "Watervo - Water Leak Monitor",
    description:
      "Smart water leak detection and monitoring system that helps prevent water waste and property damage through real-time alerts and analytics.",
    tags: ["IoT", "Sensors", "React", "Node.js"],
    githubUrl: "https://github.com/Mukundwa-Aurore",
    featured: true,
  },
  {
    id: 4,
    title: "Code Characters - Guessing Game",
    description:
      "Interactive educational game that helps students learn programming concepts through fun character-based challenges and code puzzles.",
    tags: ["JavaScript", "Education", "Game Dev", "UI/UX"],
    githubUrl: "https://github.com/Mukundwa-Aurore",
    featured: true,
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />

      <main className="mx-auto max-w-7xl px-6 pt-32 pb-24">
        <div className="mb-16 animate-fade-in-up">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance lg:text-5xl">
            <span className="text-foreground">My</span> <span className="text-primary">Projects</span>
          </h1>
          <p className="text-lg text-foreground/70 text-pretty">
            A collection of projects showcasing my journey in software development. Each project represents a learning
            experience and a step forward in my technical growth.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className={`group flex flex-col overflow-hidden border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 transition-all hover:scale-105 animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              <CardHeader>
                <CardTitle className="text-xl text-primary group-hover:text-primary/90 transition-colors flex items-start justify-between">
                  <span>{project.title}</span>
                  {project.featured && (
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">Featured</span>
                  )}
                </CardTitle>
                <CardDescription className="leading-relaxed text-foreground/70">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1 text-xs group-hover:bg-primary/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="flex-1 border-primary/30 hover:bg-primary/10 hover:border-primary bg-transparent"
                >
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View Code
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 rounded-xl border border-primary/30 bg-primary/5 backdrop-blur-sm p-8 text-center animate-fade-in-up delay-500">
          <h3 className="text-2xl font-bold mb-4 text-primary">See More on GitHub</h3>
          <p className="text-foreground/70 mb-6">
            Check out my GitHub profile for more projects, contributions, and code samples.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background">
            <a href="https://github.com/Mukundwa-Aurore" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              Visit GitHub Profile
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  )
}
