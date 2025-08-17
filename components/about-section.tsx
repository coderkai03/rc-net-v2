"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap } from "lucide-react"

const skillCategories = {
  "Programming Languages": ["JavaScript", "TypeScript", "Java", "C/C++", "C#", "Python", "SQL", "Kotlin", "HTML/CSS"],
  "Developer Tools": [
    "Postman",
    "Vercel",
    "Firebase",
    "Clerk",
    "Google Console",
    "Supabase",
    "GraphQL",
    "Docker",
    "ChromaDB",
    "Azure Cloud",
  ],
  Libraries: [
    "OpenAI",
    "Anthropic",
    "NumPy",
    "Pandas",
    "Scikit Learn",
    "MatplotLib",
    "OpenCV",
    "PyTorch",
    "TensorFlow",
    "Keras",
  ],
  Frameworks: ["React", "Node.js", "Next.js", "TypeScript", "Flask", "Material UI", "ExpressJS"],
}

const education = [
  {
    school: "Western Governors University",
    degree: "Bachelor of Science in Computer Science",
    period: "May 2026",
    location: "Salt Lake City, UT",
    logo: "/wgu-logo.png",
  },
  {
    school: "Riverside City College",
    degree: "Associate of Science in Computer Science",
    period: "Aug. 2021 – May 2024",
    location: "Riverside, CA",
    logo: "/riverside-city-college-logo.png",
  },
]

export function AboutSection() {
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
    <section id="about" ref={sectionRef} className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="scroll-fade-in">
          <h2 className="text-4xl font-bold text-center mb-12 text-glow">About Me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="scroll-fade-in">
            <Card className="hover-lightning h-full">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed mb-6">
                  <strong>AI Engineer specializing in intelligent automation and full-stack development.</strong>{" "}
                  Currently at Ayzenberg, I build AI agents that automate workflows for 500+ employees using Microsoft
                  Teams and Azure.
                </p>
                <p className="text-lg leading-relaxed">
                  My journey began with two Microsoft internships where I enhanced Copilot search accuracy and built
                  real-time collaboration tools. Now I lead hackathon communities, win competitions like LA Hacks, and
                  push the boundaries of what's possible with AI-powered solutions.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="scroll-fade-in">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <GraduationCap className="mr-3 text-accent" />
              Education
            </h3>
            <div className="space-y-4 mb-8">
              {education.map((edu, index) => (
                <Card key={index} className="hover-lightning">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={edu.logo || "/placeholder.svg"}
                        alt={`${edu.school} logo`}
                        className="w-12 h-12 rounded-lg object-contain bg-white/10 p-1"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-primary">{edu.school}</h4>
                        <p className="text-sm text-muted-foreground">{edu.degree}</p>
                        <p className="text-xs text-muted-foreground">
                          {edu.period} • {edu.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="scroll-fade-in mt-12">
          <h3 className="text-2xl font-bold mb-8 text-center">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skillCategories).map(([category, skills], categoryIndex) => (
              <Card key={category} className="hover-lightning">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-accent mb-4">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="hover-lightning text-xs"
                        style={{ animationDelay: `${(categoryIndex * skills.length + index) * 0.05}s` }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
