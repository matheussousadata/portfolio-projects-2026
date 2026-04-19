"use client"

import { motion } from "framer-motion"

interface NavigationProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  showNav?: boolean
}

const tabs = [
  { id: "profile", label: "PROFIL" },
  { id: "projects", label: "PROJECT" },
  { id: "contact", label: "CONTACT PERSON" },
]

export function Navigation({ activeTab, setActiveTab, showNav = true }: NavigationProps) {
  if (!showNav || activeTab === "start" || activeTab === "options" || activeTab === "exit") return null

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center py-6 px-8"
    >
      {/* Back button */}
      <motion.button
        onClick={() => setActiveTab("start")}
        className="flex items-center gap-2 text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span className="uppercase">Back</span>
      </motion.button>

      {/* Tabs */}
      <div className="flex items-center gap-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 px-4 py-1.5 ${
              activeTab === tab.id
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="navActiveTab"
                className="absolute inset-0 border border-foreground/80"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Spacer for balance */}
      <div className="w-16" />
    </motion.nav>
  )
}
