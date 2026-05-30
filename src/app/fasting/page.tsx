'use client'

import { useState, useEffect } from 'react'

export default function FastingPage() {
  const [fasting, setFasting] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [target, setTarget] = useState(16) // hours

  useEffect(() => {
    if (!fasting) return
    const interval = setInterval(() => {
      setElapsed((e) => e + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [fasting])

  const toggle = () => {
    if (fasting) {
      setFasting(false)
      setElapsed(0)
    } else {
      setFasting(true)
      setElapsed(0)
    }
  }

  const remaining = target * 3600 - elapsed
  const hours = Math.floor(elapsed / 3600)
  const mins = Math.floor((elapsed % 3600) / 60)

  const remHours = Math.floor(remaining / 3600)
  const remMins = Math.floor((remaining % 3600) / 60)

  const progress = Math.min(elapsed / (target * 3600), 1)

  return (
    <div className="p-6 sm:p-10 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Fasting Timer</h1>
        <p className="text-muted mt-1">Track your intermittent fasting windows</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-border flex flex-col items-center">
          <div className="relative mb-6">
            <svg width="200" height="200" className="-rotate-90">
              <circle cx="100" cy="100" r="85" fill="none" stroke="#e4e4e7" strokeWidth="10" />
              <circle
                cx="100" cy="100" r="85" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={`${progress * 534} 534`}
                style={{ transition: 'stroke-dasharray 0.5s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {fasting ? (
                <>
                  <p className="text-3xl font-bold">
                    {hours}h {String(mins).padStart(2, '0')}m
                  </p>
                  <p className="text-sm text-muted">Elapsed</p>
                  <p className="mt-2 text-xs text-muted">
                    {remHours}h {remMins}m remaining
                  </p>
                </>
              ) : (
                <>
                  <p className="text-4xl font-bold">--:--</p>
                  <p className="text-sm text-muted">Not started</p>
                </>
              )}
            </div>
          </div>

          <button
            onClick={toggle}
            className={`inline-flex items-center gap-2 rounded-2xl px-10 py-4 text-lg font-bold text-white shadow-lg transition-all ${
              fasting ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-primary-dark'
            }`}
          >
            {fasting ? '■ Stop Fast' : '▶ Start Fast'}
          </button>

          <div className="mt-6 flex gap-2">
            {[12, 14, 16, 18, 20].map((h) => (
              <button
                key={h}
                onClick={() => setTarget(h)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  target === h
                    ? 'bg-primary text-white'
                    : 'bg-surface hover:bg-primary-light'
                }`}
              >
                {h}:00
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">Fasting History</h3>
            <div className="flex items-end justify-between gap-2 h-28">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => {
                const vals = [13, 16, 0, 14, 18, 16, 12]
                return (
                  <div key={d} className="flex flex-col items-center gap-1.5 flex-1">
                    <div
                      className={`w-full rounded-lg ${vals[i] >= target ? 'bg-primary' : 'bg-primary/30'}`}
                      style={{ height: `${(vals[i] / 20) * 100}%`, minHeight: vals[i] ? '8px' : '0' }}
                    />
                    <span className="text-[10px] text-muted">{d}</span>
                    <span className="text-[10px] font-semibold">{vals[i] || '-'}h</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-6 text-white shadow-sm">
            <span className="text-2xl">🧠</span>
            <h3 className="font-semibold mt-2">AI Fasting Insight</h3>
            <p className="mt-2 text-sm opacity-90 leading-relaxed">
              Your most consistent fasting window is 16:8. Try incorporating a 24-hour fast
              once a week to boost autophagy and metabolic flexibility.
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs">🔥 4 fasts this week</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs">⏱ Avg 14.2h</span>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">Tips for Your Fast</h3>
            <ul className="space-y-2 text-sm">
              {[
                'Stay hydrated — water, black coffee, and unsweetened tea are allowed',
                'Break your fast gently with a light meal to avoid digestive discomfort',
                'Electrolytes (sodium, potassium, magnesium) help reduce fasting fatigue',
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✦</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
