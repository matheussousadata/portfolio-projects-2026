"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface HeroSectionProps {
  setActiveTab: (tab: string) => void
}

export function HeroSection({ setActiveTab }: HeroSectionProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 py-16">
      {/* Background blue glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0a0f1e] to-[#0a0f1e]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#1a3a5c]/20 rounded-full blur-[100px]" />
      


      {/* Main content */}
      <div className="flex flex-col items-center gap-6 z-10">
        {/* Profile photo with red arc - LARGER */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Red arc on left side */}
          <svg 
            className="absolute -left-8 -top-3 w-[220px] h-[220px]"
            viewBox="0 0 220 220"
          >
            <defs>
              <linearGradient id="redArcGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c41e3a" />
                <stop offset="50%" stopColor="#8b1a2d" />
                <stop offset="100%" stopColor="#4a0d15" />
              </linearGradient>
              <filter id="redGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 35 185 A 90 90 0 1 1 185 185"
              fill="none"
              stroke="url(#redArcGradient)"
              strokeWidth="22"
              strokeLinecap="round"
              filter="url(#redGlow)"
            />
          </svg>
          
          {/* Profile image - LARGER with blend effect */}
          <div 
            className="w-[180px] h-[180px] rounded-full overflow-hidden relative z-10"
            style={{
              maskImage: "radial-gradient(circle, black 60%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(circle, black 60%, transparent 100%)",
            }}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-18%20at%2019.56.31-jrKo4S5OX85ML0kKzwoBOMr4S2FTAp.jpeg"
              alt="Matheus Sousa"
              width={180}
              height={180}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div 
          className="flex items-baseline gap-4 mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h1 
            className="text-5xl md:text-6xl tracking-wide text-foreground uppercase"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            Portfolio
          </h1>
          <span className="text-2xl md:text-3xl font-light text-muted-foreground tracking-wider">2026</span>
        </motion.div>

        {/* Subtitle */}
        <motion.div 
          className="flex items-center gap-2 text-xs text-muted-foreground tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="w-2.5 h-2.5 border border-muted-foreground" />
          <span className="uppercase">Data Analyst & AI Engineering</span>
        </motion.div>

        {/* Menu */}
        <motion.nav 
          className="flex flex-col items-center gap-4 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {[
            { id: "profile", label: "START" },
            { id: "options", label: "OPTIONS" },
            { id: "exit", label: "EXIT" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="text-xs tracking-[0.25em] text-foreground hover:text-primary transition-colors duration-300 uppercase"
            >
              {item.label}
            </button>
          ))}
        </motion.nav>
      </div>
    </section>
  )
}
