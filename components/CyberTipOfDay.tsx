"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Lightbulb, ChevronRight } from "lucide-react"

const cyberTips = [
  {
    title: "Strong Passwords",
    tip: "Use at least 12 characters with a mix of uppercase, lowercase, numbers, and symbols.",
  },
  {
    title: "Two-Factor Authentication",
    tip: "Enable 2FA on all your important accounts for an extra layer of security.",
  },
  {
    title: "Phishing Awareness",
    tip: "Always verify sender email addresses before clicking links or downloading attachments.",
  },
  {
    title: "Regular Updates",
    tip: "Keep your operating system and applications updated to patch security vulnerabilities.",
  },
  {
    title: "Public Wi-Fi Safety",
    tip: "Never access sensitive information on public Wi-Fi without using a VPN.",
  },
  {
    title: "Data Backup",
    tip: "Regularly backup your important data to protect against ransomware attacks.",
  },
  {
    title: "Social Engineering",
    tip: "Be skeptical of unsolicited calls or messages asking for personal information.",
  },
  {
    title: "Browser Security",
    tip: "Clear your browsing history and cookies regularly, especially on shared devices.",
  },
]

export const CyberTipOfDay = () => {
  const [currentTip, setCurrentTip] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % cyberTips.length)
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  if (!isVisible) {
    return (
      <motion.button
        onClick={() => setIsVisible(true)}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-6 left-6 z-40 gradient-bg p-3 rounded-full shadow-lg"
      >
        <Lightbulb className="w-6 h-6 text-white" />
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 left-6 z-40 glass-card rounded-2xl border border-purple-400/30 w-96 p-4"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-400" />
          <h4 className="text-white font-bold bruno-ace-regular text-sm">Cyber Tip of the Day</h4>
        </div>
        <button onClick={() => setIsVisible(false)} className="text-gray-400 hover:text-white">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentTip}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
        >
          <h5 className="text-purple-300 font-semibold mb-2">{cyberTips[currentTip].title}</h5>
          <p className="text-gray-300 text-sm leading-relaxed">{cyberTips[currentTip].tip}</p>
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-1 mt-4">
        {cyberTips.map((_, idx) => (
          <div
            key={idx}
            className={`h-1 flex-1 rounded-full ${
              idx === currentTip ? "bg-purple-400" : "bg-white/10"
            }`}
          />
        ))}
      </div>
    </motion.div>
  )
}
