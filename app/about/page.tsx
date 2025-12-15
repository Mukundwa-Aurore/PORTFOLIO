"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { Award, Code2, BookOpen } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Header />

      <main className="mx-auto max-w-4xl px-6 pt-32 pb-24">
        <div className="space-y-12">
          <div className="animate-fade-in-up">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance lg:text-5xl">
              <span className="text-foreground">About</span> <span className="text-primary">Me</span>
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed text-pretty">
              I'm a student at Rwanda Coding Academy, learning to turn ideas into real, working software. I care about
              calm, clear interfaces and small details that make digital experiences feel human.
            </p>
          </div>

          <div className="space-y-6 animate-fade-in-up delay-100">
            <p className="leading-relaxed text-foreground/80">
              Currently studying at Rwanda Coding Academy in Nyabihu District, I focus on building software that solves
              real problems. My approach combines technical skills with thoughtful design, ensuring that every project
              is both functional and user-friendly.
            </p>
            <p className="leading-relaxed text-foreground/80">
              Beyond coding, I'm passionate about leadership and mentoring. As President of the Computer Science Club
              and a STEM tutor, I believe in sharing knowledge and helping others grow in their tech journey.
            </p>
          </div>

          {/* Leadership & Achievements */}
          <div className="mt-16 animate-fade-in-up delay-200">
            <h2 className="mb-8 text-2xl font-bold flex items-center gap-3">
              <Award className="h-6 w-6 text-primary" />
              <span>Leadership & Achievements</span>
            </h2>
            <div className="space-y-6">
              <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-primary">Computer Science Club President</h3>
                  <span className="text-sm text-foreground/60">2023 - Present</span>
                </div>
                <p className="text-sm text-foreground/70">
                  Leading the Computer Science Club at Rwanda Coding Academy, organizing events, workshops, and
                  fostering a collaborative learning environment for students.
                </p>
              </div>

              <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-primary">STEM Tutor & Mentor</h3>
                  <span className="text-sm text-foreground/60">2022 - Present</span>
                </div>
                <p className="text-sm text-foreground/70">
                  Providing peer support and tutoring in STEM subjects, helping fellow students understand complex
                  concepts and develop problem-solving skills.
                </p>
              </div>

              <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-primary">Tech Lead - School Projects</h3>
                  <span className="text-sm text-foreground/60">2022 - 2024</span>
                </div>
                <p className="text-sm text-foreground/70">
                  Led technical implementation for multiple school projects, coordinating team efforts and ensuring
                  quality deliverables.
                </p>
              </div>

              <div className="group rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-primary">Volunteer Web Developer</h3>
                  <span className="text-sm text-foreground/60">2021 - Present</span>
                </div>
                <p className="text-sm text-foreground/70">
                  Contributing web development skills to local initiatives and non-profit organizations, helping them
                  establish their online presence.
                </p>
              </div>
            </div>
          </div>

          {/* Certificates & Awards */}
          <div className="mt-16 animate-fade-in-up delay-300">
            <h2 className="mb-8 text-2xl font-bold flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-primary" />
              <span>Certificates & Awards</span>
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="group rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent backdrop-blur-sm p-6 hover:border-primary/50 hover:from-primary/15 transition-all">
                <Award className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-primary mb-2">RCA Hackathon Winner</h3>
                <p className="text-sm text-foreground/70 mb-2">3rd & 4th Editions</p>
                <p className="text-xs text-foreground/60">Rwanda Coding Academy, 2023-2024</p>
              </div>

              <div className="group rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent backdrop-blur-sm p-6 hover:border-primary/50 hover:from-primary/15 transition-all">
                <Award className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-primary mb-2">Leadership Certificates</h3>
                <p className="text-sm text-foreground/70 mb-2">John C. Maxwell iLead</p>
                <p className="text-xs text-foreground/60">2023-2024</p>
              </div>

              <div className="group rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent backdrop-blur-sm p-6 hover:border-primary/50 hover:from-primary/15 transition-all md:col-span-2">
                <Code2 className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-primary mb-2">Additional Technical Certificates</h3>
                <p className="text-sm text-foreground/70">Various programming and technical courses, ongoing</p>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mt-16 animate-fade-in-up delay-400">
            <h2 className="mb-8 text-2xl font-bold flex items-center gap-3">
              <Code2 className="h-6 w-6 text-primary" />
              <span>Skills & Technologies</span>
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 font-semibold text-primary">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {["React", "Next.js", "JavaScript", "HTML/CSS", "Tailwind CSS", "UI/UX Design"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1 text-sm hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-primary">Backend & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {["Node.js", "APIs", "Git", "Databases", "Problem Solving"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1 text-sm hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-primary">Leadership</h3>
                <div className="flex flex-wrap gap-2">
                  {["Team Management", "Mentoring", "Project Leadership", "Communication"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1 text-sm hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-primary">Other</h3>
                <div className="flex flex-wrap gap-2">
                  {["Tutoring", "Community Building", "Volunteer Work", "Continuous Learning"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1 text-sm hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
