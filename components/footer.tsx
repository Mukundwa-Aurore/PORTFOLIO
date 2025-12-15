import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-primary/20 bg-background/50 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h3 className="mb-4 text-lg font-bold text-primary">MUKUNDWA Aurore</h3>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Aspiring software creator learning to turn ideas into real, working software at Rwanda Coding Academy.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-foreground/60 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-foreground/60 hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/story" className="text-sm text-foreground/60 hover:text-primary transition-colors">
                  My Story
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm text-foreground/60 hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-foreground/60 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Projects Column */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Featured Projects</h4>
            <ul className="space-y-2">
              <li className="text-sm text-foreground/60">Syntok - Sign Language</li>
              <li className="text-sm text-foreground/60">SmartSo - Solar Tracker</li>
              <li className="text-sm text-foreground/60">Watervo - Water Monitor</li>
              <li className="text-sm text-foreground/60">Code Characters Game</li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Connect</h4>
            <div className="flex gap-3 mb-4">
              <a
                href="https://github.com/Mukundwa-Aurore"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-primary transition-colors hover:bg-primary hover:text-background"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-primary transition-colors hover:bg-primary hover:text-background"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:mukundwaa35@gmail.com"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-primary transition-colors hover:bg-primary hover:text-background"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs text-foreground/60">
              <Mail className="inline h-3 w-3 mr-1" />
              mukundwaa35@gmail.com
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
