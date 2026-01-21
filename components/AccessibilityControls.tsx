"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Settings, Moon, Sun, Type, Zap } from "lucide-react"
import { useTheme } from "next-themes"

export const AccessibilityControls = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [fontSize, setFontSize] = useState(100)
  const [reducedMotion, setReducedMotion] = useState(false)
  const { theme, setTheme } = useTheme()

  const handleFontSizeChange = (newSize: number) => {
    setFontSize(newSize)
    document.documentElement.style.fontSize = `${newSize}%`
  }

  const toggleReducedMotion = () => {
    setReducedMotion(!reducedMotion)
    if (!reducedMotion) {
      document.documentElement.classList.add("reduce-motion")
    } else {
      document.documentElement.classList.remove("reduce-motion")
    }
  }

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed right-6 top-24 z-50 glass-card p-3 rounded-full shadow-lg border border-purple-400/30"
      >
        <Settings className="w-6 h-6 text-purple-400" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed right-6 top-40 z-50 glass-card p-6 rounded-2xl shadow-2xl border border-purple-400/30 w-80"
          >
            <h3 className="text-white font-bold mb-4 bruno-ace-regular">Accessibility</h3>

            <div className="space-y-4">
              <div>
                <label className="text-gray-300 text-sm mb-2 block">Theme</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setTheme("light")}
                    className={`flex-1 p-3 rounded-lg glass-card border ${
                      theme === "light" ? "border-purple-400" : "border-white/10"
                    }`}
                  >
                    <Sun className="w-5 h-5 text-yellow-400 mx-auto" />
                  </button>
                  <button
                    onClick={() => setTheme("dark")}
                    className={`flex-1 p-3 rounded-lg glass-card border ${
                      theme === "dark" ? "border-purple-400" : "border-white/10"
                    }`}
                  >
                    <Moon className="w-5 h-5 text-blue-400 mx-auto" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-gray-300 text-sm mb-2 block flex items-center gap-2">
                  <Type className="w-4 h-4" />
                  Font Size: {fontSize}%
                </label>
                <input
                  type="range"
                  min="80"
                  max="120"
                  value={fontSize}
                  onChange={(e) => handleFontSizeChange(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Smaller</span>
                  <span>Larger</span>
                </div>
              </div>

              <div>
                <button
                  onClick={toggleReducedMotion}
                  className={`w-full p-3 rounded-lg glass-card border flex items-center justify-between ${
                    reducedMotion ? "border-purple-400" : "border-white/10"
                  }`}
                >
                  <span className="text-gray-300 text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Reduced Motion
                  </span>
                  <span className={`text-xs ${reducedMotion ? "text-green-400" : "text-gray-400"}`}>
                    {reducedMotion ? "ON" : "OFF"}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
