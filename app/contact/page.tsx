"use client"

import type React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { Send, Github, Linkedin, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your message! I'll get back to you soon.")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />

      <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column - Info */}
          <div className="animate-fade-in-up">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance lg:text-5xl">
              <span className="text-foreground">Get In</span> <span className="text-primary">Touch</span>
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-foreground/70 text-pretty">
              I'm always open to discussing new projects, opportunities, or ideas. Whether you want to collaborate or
              just say hello, feel free to reach out!
            </p>

            <div className="space-y-6">
              <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 group-hover:scale-110 transition-transform">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Email</h3>
                    <a
                      href="mailto:mukundwaa35@gmail.com"
                      className="text-sm text-foreground/70 hover:text-primary transition-colors"
                    >
                      mukundwaa35@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 group-hover:scale-110 transition-transform">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Location</h3>
                    <p className="text-sm text-foreground/70">Kigali, Rwanda</p>
                    <p className="text-xs text-foreground/60">Rwanda Coding Academy, Nyabihu District</p>
                  </div>
                </div>
              </div>

              <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 group-hover:scale-110 transition-transform">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Availability</h3>
                    <p className="text-sm text-foreground/70">Open to opportunities and collaborations</p>
                    <p className="text-xs text-foreground/60">Usually respond within 24-48 hours</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-xl font-semibold text-primary">Connect With Me</h2>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/Mukundwa-Aurore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-all hover:bg-primary hover:text-background hover:scale-110"
                    aria-label="GitHub"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-all hover:bg-primary hover:text-background hover:scale-110"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="mailto:mukundwaa35@gmail.com"
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-all hover:bg-primary hover:text-background hover:scale-110"
                    aria-label="Email"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-8 animate-fade-in-up delay-200">
            <h2 className="mb-6 text-2xl font-semibold text-primary">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground/80">
                  Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border-primary/30 bg-background/50 focus:border-primary"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground/80">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="mukundwaa35@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-primary/30 bg-background/50 focus:border-primary"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-foreground/80">
                  Subject
                </Label>
                <Input
                  id="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="border-primary/30 bg-background/50 focus:border-primary"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground/80">
                  Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project or idea..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="border-primary/30 bg-background/50 focus:border-primary resize-none"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-background group" size="lg">
                <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
