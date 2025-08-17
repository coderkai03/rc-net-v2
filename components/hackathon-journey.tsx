"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, RotateCcw, MapPin, Trophy, Calendar } from "lucide-react"

interface HackathonEvent {
  id: string
  name: string
  location: string
  coordinates: [number, number] // [lat, lng]
  date: string
  project: string
  award?: string
  description: string
  tech: string[]
}

const hackathonEvents: HackathonEvent[] = [
  {
    id: "1",
    name: "LA Hacks 2025",
    location: "Los Angeles, CA",
    coordinates: [34.0522, -118.2437],
    date: "Apr 2025",
    project: "AERIS",
    award: "Groq 1st Place",
    description: "AI drone system that locates disaster victims and dispatches responders automatically",
    tech: ["Next.js", "YOLOv8", "Groq", "LLaMA", "Supabase", "FastAPI", "Twilio"],
  },
  {
    id: "2",
    name: "Hack Dearborn 2025",
    location: "Dearborn, MI",
    coordinates: [42.3223, -83.1763],
    date: "May 2025",
    project: "SwarmAid",
    award: "2nd Place Overall",
    description: "Decentralized agent system to distribute food from suppliers to shelters in 4-7 seconds",
    tech: ["Python", "OpenAI Swarm", "Leaflet.js", "Next.js", "OpenAI"],
  },
  {
    id: "3",
    name: "Local Hackathon",
    location: "Riverside, CA",
    coordinates: [33.9533, -117.3962],
    date: "Mar 2025",
    project: "ICUthere",
    award: undefined,
    description: "AI-powered ER triage platform that reduces patient intake time by 94%",
    tech: ["Next.js", "Supabase", "Shadcn", "Hume AI", "OpenAI"],
  },
  {
    id: "4",
    name: "Virtual Hackathon",
    location: "Remote",
    coordinates: [34.0522, -118.2437], // Default to LA for visualization
    date: "Nov 2024",
    project: "Synergy",
    award: undefined,
    description: "Team-matching web platform to help 4,000+ hackers find teammates at major hackathons",
    tech: ["Next.js", "Flask", "Supabase", "LangChain", "Vercel", "OpenAI"],
  },
]

export function HackathonJourney() {
  const [currentEventIndex, setCurrentEventIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<HackathonEvent | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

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

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentEventIndex((prev) => {
          if (prev >= hackathonEvents.length - 1) {
            setIsPlaying(false)
            return prev
          }
          return prev + 1
        })
      }, 2000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying])

  const handlePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setIsPlaying(false)
    setCurrentEventIndex(0)
  }

  const handleEventClick = (event: HackathonEvent, index: number) => {
    setSelectedEvent(event)
    setCurrentEventIndex(index)
    setIsPlaying(false)
  }

  return (
    <section id="hackathons" ref={sectionRef} className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="scroll-fade-in">
          <h2 className="text-4xl font-bold text-center mb-12 text-glow">Hackathon Journey</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Follow my journey across hackathons, building award-winning AI solutions and connecting with the developer
            community.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Visualization */}
          <div className="lg:col-span-2 scroll-fade-in">
            <Card className="hover-lightning h-96">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-accent" />
                    <span>Flight Path Visualization</span>
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={handlePlay} className="hover-lightning bg-transparent">
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleReset}
                      className="hover-lightning bg-transparent"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-full">
                {/* Simplified map representation */}
                <div className="relative w-full h-64 bg-gradient-to-br from-background to-card rounded-lg border overflow-hidden">
                  {/* US Map outline (simplified) */}
                  <div className="absolute inset-4 border border-muted-foreground/20 rounded-lg"></div>

                  {/* Hackathon locations */}
                  {hackathonEvents.map((event, index) => {
                    const isActive = index <= currentEventIndex
                    const isCurrent = index === currentEventIndex

                    // Simple positioning based on coordinates (approximated for US map)
                    const left =
                      event.location === "Los Angeles, CA"
                        ? "15%"
                        : event.location === "Dearborn, MI"
                          ? "65%"
                          : event.location === "Riverside, CA"
                            ? "20%"
                            : "50%"
                    const top =
                      event.location === "Los Angeles, CA"
                        ? "70%"
                        : event.location === "Dearborn, MI"
                          ? "30%"
                          : event.location === "Riverside, CA"
                            ? "75%"
                            : "50%"

                    return (
                      <div
                        key={event.id}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 ${
                          isActive ? "opacity-100 scale-100" : "opacity-30 scale-75"
                        }`}
                        style={{ left, top }}
                        onClick={() => handleEventClick(event, index)}
                      >
                        <div
                          className={`w-4 h-4 rounded-full border-2 ${
                            isCurrent
                              ? "bg-primary border-primary shadow-lg shadow-primary/50 animate-pulse"
                              : isActive
                                ? "bg-accent border-accent"
                                : "bg-muted border-muted-foreground"
                          }`}
                        ></div>
                        {isCurrent && (
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                            <Badge variant="secondary" className="text-xs">
                              {event.name}
                            </Badge>
                          </div>
                        )}
                      </div>
                    )
                  })}

                  {/* Flight paths */}
                  {hackathonEvents.slice(0, currentEventIndex).map((_, index) => (
                    <div
                      key={`path-${index}`}
                      className="absolute w-0.5 h-16 bg-gradient-to-b from-primary to-transparent opacity-50 animate-pulse"
                      style={{
                        left: `${20 + index * 15}%`,
                        top: `${30 + index * 10}%`,
                        transform: `rotate(${45 + index * 30}deg)`,
                      }}
                    ></div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Timeline Controls & Event Details */}
          <div className="scroll-fade-in">
            <Card className="hover-lightning">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="h-5 w-5 text-accent" />
                  <span>Event Timeline</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hackathonEvents.map((event, index) => (
                    <div
                      key={event.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-all duration-300 ${
                        index === currentEventIndex
                          ? "border-primary bg-primary/10"
                          : index < currentEventIndex
                            ? "border-accent/50 bg-accent/5"
                            : "border-muted bg-muted/20"
                      }`}
                      onClick={() => handleEventClick(event, index)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-sm">{event.name}</h4>
                        <Badge variant="outline" className="text-xs">
                          <Calendar className="h-3 w-3 mr-1" />
                          {event.date}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{event.location}</p>
                      <p className="text-sm font-medium text-primary">{event.project}</p>
                      {event.award && (
                        <Badge variant="secondary" className="text-xs mt-1">
                          <Trophy className="h-3 w-3 mr-1" />
                          {event.award}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Selected Event Details Modal */}
        {selectedEvent && (
          <div className="scroll-fade-in mt-8">
            <Card className="hover-lightning">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-accent" />
                    <span>{selectedEvent.name}</span>
                  </CardTitle>
                  {selectedEvent.award && (
                    <Badge variant="secondary">
                      <Trophy className="h-4 w-4 mr-1" />
                      {selectedEvent.award}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">{selectedEvent.project}</h4>
                    <p className="text-muted-foreground mb-4">{selectedEvent.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {selectedEvent.date}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {selectedEvent.location}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-3">Technologies Used</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedEvent.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  )
}
