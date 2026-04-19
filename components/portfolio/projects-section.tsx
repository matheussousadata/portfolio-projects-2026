"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Navigation } from "./navigation"

interface ProjectsSectionProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const projects = [
  {
    id: 1,
    title: "GoKai",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Brasil-Alo0oI6yVdPPIVi97p6HivRkyMejVN.png",
    description: "Plataforma de gestao para academias de artes marciais",
  },
  {
    id: 2,
    title: "CRIVO",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Inserir%20um%20t%C3%ADtulo%20%284%29-p2qzsRcuGqnhEk4AlgzL02t0IWK7Ai.png",
    description: "Mentor de aprendizado adaptativo com IA",
  },
  {
    id: 3,
    title: "Executive Sales Report",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-18%20at%2019.52.40-NZDvFXKDyJ1UC4SGEEbq9ctSus9Lau.jpeg",
    description: "Dashboard de analise de vendas e retencao",
  },
  {
    id: 4,
    title: "RFM Analysis",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-18%20at%2019.52.40%20%281%29-DXkkjPIoQ5JVxwIX9vI4E7KA5ZBBEV.jpeg",
    description: "Segmentacao de clientes com analise RFM",
  },
]

export function ProjectsSection({ activeTab, setActiveTab }: ProjectsSectionProps) {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0f1e]" />
      
      {/* Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Content */}
      <div className="relative z-10 pt-24 px-6 md:px-12 lg:px-20 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h2 
              className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-wide inline-flex items-center gap-3"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Recap Project 2026 
              <span className="text-muted-foreground text-lg flex items-center gap-2">
                loading
                <span className="flex gap-1">
                  <motion.span
                    className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                  />
                  <motion.span
                    className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  />
                  <motion.span
                    className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                  />
                </span>
              </span>
            </h2>
          </motion.div>

          {/* Projects Grid - 2x2 layout with larger images */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="group relative rounded-xl overflow-hidden bg-muted/20 border border-border/20"
              >
                {/* Image container with proper aspect ratio */}
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-contain bg-muted/10 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 via-background/70 to-transparent p-4">
                  <h3 className="text-base font-bold text-foreground">{project.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
