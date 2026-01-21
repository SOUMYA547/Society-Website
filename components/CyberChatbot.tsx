"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { MessageCircle, X, Send, Shield } from "lucide-react"

const cyberTips = [
  "Use strong, unique passwords for each account",
  "Enable two-factor authentication whenever possible",
  "Keep your software and operating system updated",
  "Be cautious of phishing emails and suspicious links",
  "Use a VPN when on public Wi-Fi networks",
  "Regularly backup your important data",
  "Don't share personal information on social media",
  "Use encryption for sensitive communications",
]

export const CyberChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your Cyber Safety Assistant. Ask me anything about cybersecurity!", sender: "bot" },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return

    setMessages([...messages, { text: input, sender: "user" }])

    setTimeout(() => {
      const randomTip = cyberTips[Math.floor(Math.random() * cyberTips.length)]
      setMessages((prev) => [
        ...prev,
        {
          text: `Great question! Here's a tip: ${randomTip}. For more detailed information, consider attending our cybersecurity workshops!`,
          sender: "bot",
        },
      ])
    }, 1000)

    setInput("")
  }

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 gradient-bg p-4 rounded-full shadow-2xl glow"
      >
        {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-50 glass-card rounded-2xl shadow-2xl border border-purple-400/30 w-96 h-[500px] flex flex-col"
          >
            <div className="gradient-bg p-4 rounded-t-2xl flex items-center gap-3">
              <Shield className="w-6 h-6 text-white" />
              <div>
                <h3 className="text-white font-bold">Cyber Safety Assistant</h3>
                <p className="text-purple-200 text-xs">Ask about cybersecurity</p>
              </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.sender === "user"
                        ? "gradient-bg text-white"
                        : "glass-card text-gray-300 border border-purple-400/20"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-4 border-t border-purple-400/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask about cyber safety..."
                  className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-purple-400/50"
                />
                <motion.button
                  onClick={handleSend}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="gradient-bg p-2 rounded-lg"
                >
                  <Send className="w-5 h-5 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
