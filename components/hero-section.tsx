"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Lightning background effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="lightning-effect absolute top-1/4 left-1/4 w-1 h-32 bg-primary rotate-45"></div>
        <div
          className="lightning-effect absolute top-1/2 right-1/3 w-1 h-24 bg-accent rotate-12"
          style={{ animationDelay: "0.5s" }}
        ></div>
        <div
          className="lightning-effect absolute bottom-1/3 left-1/2 w-1 h-20 bg-primary -rotate-45"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="scroll-fade-in visible text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-glow">Rian Corcino</h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              AI Engineer & Full-Stack Developer building the future with intelligent systems and innovative solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-8">
              <Button size="lg" className="hover-lightning pulse-glow">
                View My Work
              </Button>
              <Button variant="outline" size="lg" className="hover-lightning bg-transparent">
                Get In Touch
              </Button>
            </div>
            <div className="flex justify-center md:justify-start space-x-6">
              <Button variant="ghost" size="icon" className="hover-lightning">
                <Github className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-lightning">
                <Linkedin className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-lightning">
                <Mail className="h-6 w-6" />
              </Button>
            </div>
          </div>

          <div className="scroll-fade-in visible flex justify-center md:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20 hover-lightning">
                <img src="/young-software-engineer-headshot.png" alt="Rian Corcino" className="w-full h-full object-cover" />
              </div>
              {/* Lightning glow effect around photo */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-xl -z-10 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
