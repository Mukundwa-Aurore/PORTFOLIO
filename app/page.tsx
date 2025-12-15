"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, ArrowRight, Code2, Sparkles, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedBackground } from "@/components/animated-background"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-6 pt-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="flex flex-col justify-center animate-fade-in-up">
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-balance lg:text-6xl animate-fade-in-up">
              <span className="text-foreground">MUKUNDWA</span>{" "}
              <span className="text-primary animate-glow">Aurore</span>
            </h1>
            <p className="mb-2 text-2xl font-semibold text-primary/90 animate-fade-in-up delay-200">
              Aspiring Software Creator
            </p>
            <p className="mb-8 text-lg leading-relaxed text-foreground/70 text-pretty animate-fade-in-up delay-300">
              Learning to turn ideas into real, working software at Rwanda Coding Academy. I care about calm, clear
              interfaces and small details that make digital experiences feel human.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-400">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background group">
                <Link href="/projects">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary/30 hover:bg-primary/10 hover:border-primary bg-transparent"
              >
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-12 flex items-center gap-4 animate-fade-in-up delay-500">
              <a
                href="https://github.com/Mukundwa-Aurore"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 transition-all hover:text-primary hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 transition-all hover:text-primary hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:mukundwaa35@gmail.com"
                className="text-foreground/60 transition-all hover:text-primary hover:scale-110"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Right Column - Animated Image */}
          <div className="flex items-center justify-center lg:justify-end animate-fade-in-up delay-200">
            <div className="relative group">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-primary/20 to-primary/5 blur-2xl group-hover:blur-3xl transition-all animate-pulse-slow" />
              <div className="relative h-[500px] w-full max-w-md overflow-hidden rounded-2xl border-2 border-primary/30 bg-card shadow-2xl shadow-primary/20 group-hover:border-primary/50 transition-all">
                <img
                  src="/professional-developer-portrait.png"
                  alt="MUKUNDWA Aurore"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Section */}
        <section className="mt-24 mb-16 animate-fade-in-up delay-600">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all hover:scale-105">
              <Code2 className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-primary mb-1">4+</h3>
              <p className="text-sm text-foreground/60">Projects Completed</p>
            </div>
            <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all hover:scale-105">
              <Award className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-primary mb-1">2x</h3>
              <p className="text-sm text-foreground/60">Hackathon Winner</p>
            </div>
            <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all hover:scale-105">
              <Sparkles className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-primary mb-1">President</h3>
              <p className="text-sm text-foreground/60">Computer Science Club</p>
            </div>
          </div>
        </section>

        {/* Core Expertise Section */}
        <section className="mt-32 pb-24">
          <h2 className="mb-4 text-3xl font-bold text-center animate-fade-in-up">Core Expertise</h2>
          <p className="mb-12 text-center text-foreground/60 animate-fade-in-up delay-100">
            Technologies and skills I work with
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Frontend Development",
                desc: "React, Next.js, JavaScript, HTML/CSS, and modern web standards",
                delay: "delay-100",
              },
              {
                title: "Backend Development",
                desc: "Node.js, API design, databases, and server-side architecture",
                delay: "delay-200",
              },
              {
                title: "UI/UX Design",
                desc: "User-centered design, prototyping, accessibility, and clean interfaces",
                delay: "delay-300",
              },
              {
                title: "Leadership",
                desc: "Team mentorship, project management, and community building",
                delay: "delay-400",
              },
            ].map((skill, i) => (
              <div
                key={i}
                className={`group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all hover:scale-105 animate-fade-in-up ${skill.delay}`}
              >
                <h3 className="mb-2 font-semibold text-primary group-hover:text-primary/90 transition-colors">
                  {skill.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{skill.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
