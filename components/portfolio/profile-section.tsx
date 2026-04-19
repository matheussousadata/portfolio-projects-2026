"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Navigation } from "./navigation"

interface ProfileSectionProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const skills = [
  { 
    label: "Python", 
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
  },
  { 
    label: "Pandas", 
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg"
  },
  { 
    label: "Matplotlib", 
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg"
  },
  { 
    label: "Excel", 
    image: "https://img.icons8.com/color/96/microsoft-excel-2019.png"
  },
  { 
    label: "Claude AI", 
    image: "https://cdn.worldvectorlogo.com/logos/anthropic-1.svg"
  },
  { 
    label: "Figma", 
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
  },
]

const languages = [
  { name: "PORTUGUÊS", level: 100 },
  { name: "ENGLISH", level: 70 },
  { name: "ESPAÑOL", level: 50 },
]

export function ProfileSection({ activeTab, setActiveTab }: ProfileSectionProps) {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background with blue side glow */}
      <div className="absolute inset-0 bg-[#0a0f1e]" />
      <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-[#1a3a5c]/30 to-transparent" />
      
      {/* Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Content */}
      <div className="relative z-10 pt-20 px-6 md:px-12 lg:px-20 min-h-screen">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr,1.2fr] gap-8 items-start">
          
          {/* Left - Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-start pt-8"
          >
            <div className="relative">
              {/* Dark gradient overlay to blend with background */}
              <div className="absolute -inset-4 bg-gradient-radial from-transparent via-[#0a0f1e]/50 to-[#0a0f1e] rounded-3xl" />
              <div className="absolute -inset-8 bg-gradient-to-r from-[#1a4a6c]/30 via-[#0a0f1e]/80 to-[#0a0f1e] rounded-3xl blur-xl" />
              
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-xl overflow-hidden">
                <Image
                  src="/images/matheus-event.jpg"
                  alt="Matheus Sousa"
                  fill
                  className="object-cover"
                  style={{
                    maskImage: "radial-gradient(ellipse 80% 90% at 50% 40%, black 40%, transparent 100%)",
                    WebkitMaskImage: "radial-gradient(ellipse 80% 90% at 50% 40%, black 40%, transparent 100%)"
                  }}
                  priority
                />
                {/* Additional overlay for smoother blending */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0f1e]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e]/30 via-transparent to-[#0a0f1e]/50" />
              </div>
              
              {/* Name below photo */}
              <div className="mt-4 text-center lg:text-left relative z-10">
                <p className="text-muted-foreground text-xs tracking-widest uppercase mb-1">Hello, I am</p>
                <h2 
                  className="text-xl md:text-2xl font-bold text-foreground uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  Matheus Sousa
                </h2>
              </div>
            </div>
          </motion.div>

          {/* Right - Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 pt-8"
          >
            {/* About Me */}
            <div>
              <h3 
                className="text-lg md:text-xl font-bold text-foreground uppercase tracking-wide mb-3"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                About Me
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed max-w-lg">
                Estudante de Inteligencia Artificial com foco em dados e aplicacao de IA para resolver problemas reais de negocio. Tenho experiencia no desenvolvimento de solucoes com analise de dados, automacao de processos e construcao de projetos praticos orientados a resultados.
              </p>
            </div>

            {/* Software Skills with images and labels */}
            <div>
              <h3 
                className="text-sm font-bold text-foreground uppercase tracking-wider mb-4"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                Software Skills
              </h3>
              <div className="flex flex-wrap gap-4">
                {skills.map((skill) => (
                  <div
                    key={skill.label}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-muted/80 to-muted/40 border border-border/30 hover:from-muted hover:to-muted/60 transition-all duration-300 hover:scale-110 p-2">
                      <Image
                        src={skill.image}
                        alt={skill.label}
                        width={32}
                        height={32}
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <span className="text-[9px] text-muted-foreground group-hover:text-foreground transition-colors uppercase tracking-wide">
                      {skill.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Experience */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">Education</h4>
                <p className="text-[10px] text-muted-foreground">2025 - Atual</p>
                <p className="text-[10px] text-muted-foreground">PIT - Piaui Instituto de Tecnologia</p>
                <p className="text-[10px] text-muted-foreground">Inteligencia Artificial</p>
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">Experience</h4>
                <p className="text-[10px] text-muted-foreground">Data Analysis</p>
                <p className="text-[10px] text-muted-foreground">AI Engineering</p>
                <p className="text-[10px] text-muted-foreground">Product Design</p>
              </div>
            </div>

            {/* Languages */}
            <div>
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">
                Language (Communication)
              </h4>
              <div className="space-y-2 max-w-xs">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-3">
                    <span className="text-[10px] text-muted-foreground w-20">{lang.name}</span>
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${lang.level}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-foreground/80 rounded-full"
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground w-8">{lang.level}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
