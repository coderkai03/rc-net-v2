"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Trophy } from "lucide-react"

const projects = [
  {
    title: "AERIS",
    description: "AI drone system that locates disaster victims and dispatches responders automatically",
    longDescription:
      "Built an intelligent disaster response system using computer vision and AI agents. The system achieved 78% accuracy in victim detection using YOLOv8 + LLaMA and automated emergency response coordination.",
    tech: ["Next.js", "YOLOv8", "Groq", "LLaMA", "Supabase", "FastAPI", "Twilio", "DAIN AI"],
    achievement: "Groq 1st Place at LA Hacks",
    github: "#",
    demo: "#",
    date: "Apr 2025",
  },
  {
    title: "SwarmAid",
    description: "Decentralized agent system to distribute food from suppliers to shelters in 4-7 seconds",
    longDescription:
      "Designed a multi-agent system using OpenAI Swarm for real-time logistics coordination. Built interactive dashboard with Leaflet.js and Python backend to simulate complex supply chain operations.",
    tech: ["Python", "OpenAI Swarm", "Leaflet.js", "Next.js", "OpenAI"],
    achievement: "2nd Place Overall at Hack Dearborn",
    github: "#",
    demo: "#",
    date: "May 2025",
  },
  {
    title: "ICUthere",
    description: "AI-powered ER triage platform that reduces patient intake time by 94%",
    longDescription:
      "Developed an empathetic voice assistant with emotion-aware capabilities using Hume AI. Created dynamic triage system with real-time patient updates and multi-language support.",
    tech: ["Next.js", "Supabase", "Shadcn", "Hume AI", "OpenAI"],
    achievement: "Healthcare Innovation Award",
    github: "#",
    demo: "#",
    date: "Mar 2025",
  },
  {
    title: "Synergy",
    description: "Team-matching web platform to help 4,000+ hackers find teammates at major hackathons",
    longDescription:
      "Built a comprehensive platform with RAG-powered recommendation system for skill-based matching. Designed scalable architecture supporting 100+ students per hackathon with real-time collaboration features.",
    tech: ["Next.js", "Flask", "Supabase", "LangChain", "Vercel", "OpenAI"],
    achievement: "Active Platform",
    github: "#",
    demo: "https://synergy.com",
    date: "Nov 2024 – Present",
  },
]

export function ProjectsSection() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".scroll-fade-in")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="scroll-fade-in">
          <h2 className="text-4xl font-bold text-center mb-12 text-glow">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="scroll-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <Card className="hover-lightning h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                      <Badge variant="outline" className="mb-2">
                        {project.date}
                      </Badge>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="icon" className="hover-lightning">
                        <Github className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="hover-lightning">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {project.achievement && (
                    <div className="flex items-center text-accent">
                      <Trophy className="h-4 w-4 mr-2" />
                      <span className="text-sm font-semibold">{project.achievement}</span>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {expandedProject === index ? project.longDescription : project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpandedProject(expandedProject === index ? null : index)}
                    className="hover-lightning"
                  >
                    {expandedProject === index ? "Show Less" : "Learn More"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
