'use client'

import { useState } from 'react'
import { CircularProgress } from '@/components/CircularProgress'

const goals = [
  { id: 'loss', label: 'Weight Loss', icon: '🔥', desc: 'Calorie deficit for fat loss', cal: 1800, protein: 120, carbs: 160, fats: 50 },
  { id: 'gain', label: 'Muscle Gain', icon: '💪', desc: 'Calorie surplus for muscle building', cal: 2800, protein: 180, carbs: 320, fats: 70 },
  { id: 'maintain', label: 'Maintain', icon: '⚖️', desc: 'Balanced maintenance calories', cal: 2200, protein: 140, carbs: 240, fats: 60 },
]

export default function GoalsPage() {
  const [selected, setSelected] = useState('loss')

  const goal = goals.find((g) => g.id === selected)!

  return (
    <div className="p-6 sm:p-10 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Diet Goals</h1>
        <p className="text-muted mt-1">Set your nutrition target and track progress</p>
      </div>

      <div className="grid gap-4 mb-8 sm:grid-cols-3">
        {goals.map((g) => (
          <button
            key={g.id}
            onClick={() => setSelected(g.id)}
            className={`rounded-2xl p-6 text-left transition-all ${
              selected === g.id
                ? 'bg-primary text-white shadow-lg ring-2 ring-primary'
                : 'bg-white shadow-sm ring-1 ring-border hover:ring-2 hover:ring-primary/30'
            }`}
          >
            <span className="text-3xl">{g.icon}</span>
            <h3 className="mt-3 font-bold text-lg">{g.label}</h3>
            <p className={`mt-1 text-sm ${selected === g.id ? 'text-white/80' : 'text-muted'}`}>{g.desc}</p>
            <p className={`mt-2 text-sm font-semibold ${selected === g.id ? 'text-white' : 'text-primary'}`}>
              {g.cal} kcal/day
            </p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-6">Daily Targets</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg">{goal.cal} kcal</p>
                <p className="text-xs text-muted">Calories</p>
              </div>
              <CircularProgress value={1450} max={goal.cal} size={64} strokeWidth={5} label="" />
            </div>
            {[
              { label: 'Protein', current: 68, target: goal.protein, unit: 'g', color: '#8b5cf6' },
              { label: 'Carbs', current: 180, target: goal.carbs, unit: 'g', color: '#10b981' },
              { label: 'Fats', current: 45, target: goal.fats, unit: 'g', color: '#f59e0b' },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{m.label}</span>
                  <span className="font-semibold">{m.current}/{m.target}{m.unit}</span>
                </div>
                <div className="h-2.5 rounded-full bg-surface overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${Math.min((m.current / m.target) * 100, 100)}%`, backgroundColor: m.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-6">Progress Overview</h3>
          <div className="flex flex-col items-center">
            <CircularProgress value={69} max={100} size={140} label="69%" sublabel="Daily goal" />
          </div>
          <div className="mt-6 grid gap-3">
            {[
              { label: 'Days tracked', value: '12', sub: 'of 30 days' },
              { label: 'Avg. calories', value: '1,890', sub: `${goal.cal} kcal goal` },
              { label: 'Meals logged', value: '34', sub: '2.8/day' },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between rounded-xl bg-surface px-4 py-3">
                <span className="text-sm text-muted">{s.label}</span>
                <div className="text-right">
                  <span className="font-semibold">{s.value}</span>
                  <span className="text-xs text-muted ml-1">{s.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-to-br from-accent to-accent-dark p-6 text-white shadow-sm">
        <div className="flex items-start gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-semibold">AI Recommendation</h3>
            <p className="mt-1 text-sm opacity-90">
              For <strong>{goal.label.toLowerCase()}</strong>, focus on {goal.id === 'loss' ? 'high-protein foods to preserve muscle while in a deficit. Include plenty of vegetables for volume without excess calories.' : goal.id === 'gain' ? 'nutrient-dense whole foods. Spread your protein across 4-5 meals for better muscle protein synthesis.' : 'a balanced distribution of macros. Prioritize whole grains, lean proteins, and healthy fats.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
