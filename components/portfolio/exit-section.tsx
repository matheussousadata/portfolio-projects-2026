"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface ExitSectionProps {
  setActiveTab: (tab: string) => void
}

const skills = [
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Data Engineering",
  "Cloud Computing",
  "MLOps",
  "Reinforcement Learning",
]

export function ExitSection({ setActiveTab }: ExitSectionProps) {
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSkillIndex((skillIndex) => (skillIndex + 1) % skills.length)
          return 0
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(progressInterval)
  }, [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 py-16">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0a0f1e] to-[#0a0f1e]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#1a3a5c]/15 rounded-full blur-[80px]" />

      {/* Back button */}
      <motion.button
        onClick={() => setActiveTab("start")}
        className="absolute top-8 left-8 z-20 flex items-center gap-2 text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span className="uppercase">Back</span>
      </motion.button>



      {/* Main content */}
      <motion.div 
        className="z-10 w-full max-w-lg text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Title */}
        <h1 
          className="text-4xl md:text-5xl tracking-wide text-foreground uppercase mb-2"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          Loading new skills
        </h1>

        {/* Animated dots */}
        <div className="flex justify-center gap-1 mb-12">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 bg-primary rounded-full"
              animate={{ 
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* Current skill being loaded */}
        <div className="mb-8">
          <motion.p
            key={currentSkillIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-lg text-foreground tracking-wider"
          >
            {skills[currentSkillIndex]}
          </motion.p>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-sm mx-auto mb-4">
          <div className="h-1 bg-border/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary/60"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.05 }}
            />
          </div>
        </div>

        {/* Progress percentage */}
        <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
          {progress}% Complete
        </p>

        {/* Skills queue */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              className={`text-[10px] tracking-widest uppercase px-3 py-1.5 border transition-all duration-300 ${
                index === currentSkillIndex
                  ? "border-primary text-primary"
                  : index < currentSkillIndex
                  ? "border-primary/30 text-primary/50 line-through"
                  : "border-border/30 text-muted-foreground/50"
              }`}
              animate={{
                scale: index === currentSkillIndex ? 1.05 : 1,
              }}
            >
              {skill}
            </motion.span>
          ))}
        </div>

        {/* Subtitle */}
        <p className="mt-12 text-xs tracking-[0.2em] text-muted-foreground/60 uppercase">
          Always learning, always growing
        </p>
      </motion.div>
    </section>
  )
}
