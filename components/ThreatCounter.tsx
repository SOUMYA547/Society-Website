"use client"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Shield, AlertTriangle, CheckCircle } from "lucide-react"

export const ThreatCounter = () => {
  const [threats, setThreats] = useState(0)
  const [blocked, setBlocked] = useState(0)
  const [secure, setSecure] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setThreats((prev) => prev + Math.floor(Math.random() * 5))
      setBlocked((prev) => prev + Math.floor(Math.random() * 3))
      setSecure((prev) => prev + Math.floor(Math.random() * 10))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed top-24 left-6 z-40 glass-card p-4 rounded-2xl border border-purple-400/30 w-64">
      <h4 className="text-white font-bold mb-3 bruno-ace-regular text-sm">Threat Monitor</h4>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-gray-300 text-xs">Threats Detected</span>
          </div>
          <motion.span
            key={threats}
            initial={{ scale: 1.5, color: "#ef4444" }}
            animate={{ scale: 1, color: "#fbbf24" }}
            className="text-yellow-400 font-bold"
          >
            {threats.toLocaleString()}
          </motion.span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="text-gray-300 text-xs">Blocked</span>
          </div>
          <motion.span
            key={blocked}
            initial={{ scale: 1.5, color: "#3b82f6" }}
            animate={{ scale: 1, color: "#60a5fa" }}
            className="text-blue-400 font-bold"
          >
            {blocked.toLocaleString()}
          </motion.span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-gray-300 text-xs">Systems Secure</span>
          </div>
          <motion.span
            key={secure}
            initial={{ scale: 1.5, color: "#10b981" }}
            animate={{ scale: 1, color: "#34d399" }}
            className="text-green-400 font-bold"
          >
            {secure.toLocaleString()}
          </motion.span>
        </div>
      </div>
    </div>
  )
}
