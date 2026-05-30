'use client'

import { useState } from 'react'

export default function FloatingChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hi! I\'m your Diet Coach. Ask me anything about nutrition.' },
  ])
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    setMessages((m) => [...m, { role: 'user', text: input }])
    setInput('')
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { role: 'ai', text: 'Got it! Let me analyze that for you. Based on your meal, I\'d recommend balancing it with some leafy greens and staying hydrated. 🥗' },
      ])
    }, 800)
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-all animate-pulse-glow ${open ? 'bg-red-500 rotate-45' : 'bg-primary'}`}
      >
        <span className="text-2xl">{open ? '✕' : '✦'}</span>
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl bg-white shadow-2xl ring-1 ring-border overflow-hidden animate-slide-up">
          <div className="bg-primary p-4 text-white">
            <p className="font-semibold">🥗 Diet Coach</p>
            <p className="text-xs opacity-80">Ask me anything about nutrition</p>
          </div>

          <div className="h-72 overflow-y-auto p-4 space-y-3 bg-surface/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === 'user'
                      ? 'bg-primary text-white rounded-br-md'
                      : 'bg-white shadow-sm ring-1 ring-border rounded-bl-md'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-border p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask about a meal..."
              className="flex-1 rounded-xl bg-surface px-4 py-2.5 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={send}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white hover:bg-primary-dark transition-colors"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  )
}
