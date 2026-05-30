'use client'

import { useState } from 'react'

export default function ChatbotPage() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hi! I\'m your Diet Coach. I can help with meal analysis, nutrition questions, healthy alternatives, and diet tips. How can I help you today?' },
  ])
  const [input, setInput] = useState('')

  const quickActions = [
    { icon: '🍽️', label: 'Analyze meal', prompt: 'Analyze this meal: 2 slices of pizza and a soda' },
    { icon: '🔄', label: 'Healthy swap', prompt: 'What can I swap for white rice?' },
    { icon: '💧', label: 'Hydration tip', prompt: 'How much water should I drink daily?' },
    { icon: '🥗', label: 'Meal idea', prompt: 'Suggest a high-protein vegetarian dinner' },
  ]

  const send = (override?: string) => {
    const text = override || input
    if (!text.trim()) return
    setMessages((m) => [...m, { role: 'user', text }])
    setInput('')
    setTimeout(() => {
      const responses: Record<string, string> = {
        analyze: 'Based on your meal, here\'s the breakdown: ~600 calories, 22g protein, 65g carbs, 28g fat. Consider adding a side salad for extra fiber!',
        swap: 'Great question! Try cauliflower rice or quinoa instead. Both are nutrient-dense and lower in calories. Quinoa also adds 8g of protein per cup.',
        water: 'Aim for 2.7-3.7 liters daily. A good rule: drink when thirsty, and check your urine — pale yellow means well hydrated.',
        dinner: 'How about a chickpea and spinach curry with brown rice? ~450 calories, 18g protein, 60g carbs, 12g fat. Quick to make and packed with iron!',
      }
      let reply = "I'll analyze that for you! Based on your query, here's what I recommend: focus on whole foods, stay hydrated, and aim for balanced meals with protein, fiber, and healthy fats."
      const lower = text.toLowerCase()
      if (lower.includes('pizza') || lower.includes('meal') || lower.includes('ate') || lower.includes('lunch') || lower.includes('dinner') || lower.includes('breakfast')) reply = responses.analyze
      else if (lower.includes('swap') || lower.includes('alternative') || lower.includes('replace')) reply = responses.swap
      else if (lower.includes('water') || lower.includes('hydrate') || lower.includes('drink')) reply = responses.water
      else if (lower.includes('dinner') || lower.includes('meal idea') || lower.includes('recipe') || lower.includes('suggest')) reply = responses.dinner
      setMessages((m) => [...m, { role: 'ai', text: reply }])
    }, 700)
  }

  return (
    <div className="p-6 sm:p-10 max-w-4xl mx-auto flex flex-col h-[calc(100vh-5rem)]">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">🥗 Diet Coach</h1>
        <p className="text-muted mt-1">Your personal AI nutrition assistant</p>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {quickActions.map((q) => (
          <button
            key={q.label}
            onClick={() => send(q.prompt)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-border hover:ring-2 hover:ring-primary/30 transition-all"
          >
            <span>{q.icon}</span>
            {q.label}
          </button>
        ))}
      </div>

      <div className="flex-1 rounded-2xl bg-white shadow-sm ring-1 ring-border overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-5 py-3 ${
                  m.role === 'user'
                    ? 'bg-primary text-white rounded-br-sm'
                    : 'bg-surface rounded-bl-sm'
                }`}
              >
                <p className="text-sm leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 border-t border-border p-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Ask anything about nutrition..."
            className="flex-1 rounded-xl bg-surface px-5 py-3 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => send()}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white hover:bg-primary-dark transition-colors shadow-md"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  )
}
