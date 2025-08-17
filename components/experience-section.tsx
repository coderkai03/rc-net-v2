"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "AI Engineer",
    company: "Ayzenberg",
    location: "Pasadena, CA",
    period: "Jul. 2025 – Present",
    logo: "/ayzenberg-logo.png",
    achievements: [
      "Building AI agents for Microsoft Teams that automate 10+ workflows, reaching 500+ employees within the first month",
      "Implementing a RAG pipeline using Azure Functions and Vector Indexes from 5+ sources to unify company data",
      "Deploying LLM/embedding models via Azure AI Foundry, ensuring scalable integration with Microsoft 365",
      "Collaborating with SVPs and IT leadership to deliver AI agents aligned with organizational priorities",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Microsoft",
    location: "Redmond, WA",
    period: "Jun. 2024 – Sep. 2024",
    logo: "/microsoft-logo.png",
    achievements: [
      "Enhanced Microsoft Copilot catch-up search accuracy by 7% by optimizing queries with Azure Search",
      "Reduced search latency by 200 ms by integrating meeting summaries with C#, Azure Functions, and Kafka",
      "Increased query retrieval efficiency by 15% by optimizing search pipeline with Microsoft Knowledge Graph",
      "Learned and applied Microsoft's internal AGILE development framework through weekly sprints",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Microsoft",
    location: "Remote",
    period: "May 2023 – Jul. 2023",
    logo: "/microsoft-logo.png",
    achievements: [
      "Built real-time collaborations app for 100+ students using React, resulting in a 63% increase in classroom engagement",
      "Implemented messaging, polling, and feedback features using web sockets to enhance participation in real-time",
      "Designed analytics dashboard using GraphQL to surface action items and visualize student data",
    ],
  },
]

export function ExperienceSection() {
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
    <section id="experience" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        <div className="scroll-fade-in">
          <h2 className="text-4xl font-bold text-center mb-12 text-glow">Experience</h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary opacity-50"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="scroll-fade-in relative" style={{ animationDelay: `${index * 0.2}s` }}>
                {/* Timeline node */}
                <div className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg shadow-primary/50"></div>

                {/* Experience card */}
                <div className="ml-20">
                  <Card className="hover-lightning">
                    <CardHeader>
                      <div className="flex items-start space-x-4">
                        {/* Company logo */}
                        <img
                          src={exp.logo || "/placeholder.svg"}
                          alt={`${exp.company} logo`}
                          className="w-12 h-12 rounded-lg object-contain bg-white/10 p-2 flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div>
                              <CardTitle className="text-xl">{exp.title}</CardTitle>
                              <p className="text-lg text-primary font-semibold">{exp.company}</p>
                            </div>
                            <div className="text-left md:text-right mt-2 md:mt-0">
                              <Badge variant="outline" className="mb-1">
                                {exp.period}
                              </Badge>
                              <p className="text-sm text-muted-foreground">{exp.location}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-accent mr-2 mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
