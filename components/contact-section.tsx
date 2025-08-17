"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail, Send } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        <div className="scroll-fade-in">
          <h2 className="text-4xl font-bold text-center mb-12 text-glow">Get In Touch</h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="scroll-fade-in">
            <Card className="hover-lightning">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center space-x-2">
                  <Send className="h-5 w-5 text-accent" />
                  <span>Send Message</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  Let's discuss new opportunities, innovative projects, or connect about AI and development.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4 mb-6">
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="hover-lightning"
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="hover-lightning"
                  />
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="hover-lightning"
                  />
                  <Button type="submit" className="w-full hover-lightning pulse-glow">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>

                {/* Social links */}
                <div className="flex justify-center space-x-4 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    size="lg"
                    className="hover-lightning bg-transparent flex items-center space-x-2"
                    asChild
                  >
                    <a href="https://github.com/coderkai03" target="_blank" rel="noopener noreferrer">
                      <Github className="h-5 w-5" />
                      <span>GitHub</span>
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="hover-lightning bg-transparent flex items-center space-x-2"
                    asChild
                  >
                    <a href="https://linkedin.com/in/riancorcino" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-5 w-5" />
                      <span>LinkedIn</span>
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="hover-lightning bg-transparent flex items-center space-x-2"
                    asChild
                  >
                    <a href="mailto:riancorci@gmail.com">
                      <Mail className="h-5 w-5" />
                      <span>Email</span>
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
