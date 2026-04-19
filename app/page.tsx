"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { HeroSection } from "@/components/portfolio/hero-section"
import { ProfileSection } from "@/components/portfolio/profile-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { OptionsSection } from "@/components/portfolio/options-section"
import { ExitSection } from "@/components/portfolio/exit-section"

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("start")

  return (
    <main className="relative min-h-screen bg-[#0a0f1e] overflow-x-hidden">
      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === "start" && (
          <motion.div
            key="start"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <HeroSection setActiveTab={setActiveTab} />
          </motion.div>
        )}

        {activeTab === "profile" && (
          <motion.div
            key="profile"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <ProfileSection activeTab={activeTab} setActiveTab={setActiveTab} />
          </motion.div>
        )}

        {activeTab === "projects" && (
          <motion.div
            key="projects"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <ProjectsSection activeTab={activeTab} setActiveTab={setActiveTab} />
          </motion.div>
        )}

        {activeTab === "contact" && (
          <motion.div
            key="contact"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <ContactSection activeTab={activeTab} setActiveTab={setActiveTab} />
          </motion.div>
        )}

        {activeTab === "options" && (
          <motion.div
            key="options"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <OptionsSection setActiveTab={setActiveTab} />
          </motion.div>
        )}

        {activeTab === "exit" && (
          <motion.div
            key="exit"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <ExitSection setActiveTab={setActiveTab} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
