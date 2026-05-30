'use client'

import { useState } from 'react'

export default function AnalyzePage() {
  const [mode, setMode] = useState<'text' | 'image'>('text')
  const [textInput, setTextInput] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<null | {
    calories: number; protein: number; carbs: number; fats: number
    sugar: number; sodium: number; fiber: number
    portion: string; confidence: number
    breakdown: { name: string; calories: number; protein: number; carbs: number; fats: number }[]
    suggestions: string[]
  }>(null)

  const analyze = async () => {
    if (!textInput.trim() && mode === 'text') return
    setAnalyzing(true)
    setResult(null)
    await new Promise((r) => setTimeout(r, 1500))
    setResult({
      calories: 845,
      protein: 28,
      carbs: 118,
      fats: 32,
      sugar: 12,
      sodium: 980,
      fiber: 14,
      portion: '2 plates (medium)',
      confidence: 0.92,
      breakdown: [
        { name: '2 Aloo Parathas', calories: 420, protein: 10, carbs: 62, fats: 18 },
        { name: '1 cup Curd', calories: 98, protein: 8, carbs: 11, fats: 4 },
        { name: 'Butter (10g)', calories: 72, protein: 0, carbs: 0, fats: 8 },
        { name: 'Mixed Pickle', calories: 25, protein: 1, carbs: 5, fats: 1 },
      ],
      suggestions: [
        'Swap butter with ghee for better digestion',
        'Add a side salad for extra fiber',
        'Use whole wheat atta for more protein',
        'Try low-fat curd to reduce calories',
      ],
    })
    setAnalyzing(false)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAnalyzing(true)
    setResult(null)
    setTimeout(() => {
      setResult({
        calories: 620,
        protein: 22,
        carbs: 80,
        fats: 24,
        sugar: 8,
        sodium: 720,
        fiber: 10,
        portion: '1 bowl (large)',
        confidence: 0.87,
        breakdown: [
          { name: 'Mixed Vegetable Curry', calories: 280, protein: 8, carbs: 35, fats: 12 },
          { name: '2 Roti', calories: 240, protein: 8, carbs: 40, fats: 2 },
          { name: 'Rice (1 cup)', calories: 200, protein: 4, carbs: 45, fats: 1 },
        ],
        suggestions: [
          'Add a protein source like paneer or tofu',
          'Reduce rice portion by half for lower carbs',
        ],
      })
      setAnalyzing(false)
    }, 1800)
    setAnalyzing(true)
  }

  return (
    <div className="p-6 sm:p-10 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Meal Analyzer</h1>
        <p className="text-muted mt-1">Describe your meal or upload a photo for AI analysis</p>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setMode('text')}
          className={`rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
            mode === 'text' ? 'bg-primary text-white shadow-md' : 'bg-white ring-1 ring-border hover:bg-surface'
          }`}
        >
          ✏️ Text Input
        </button>
        <button
          onClick={() => setMode('image')}
          className={`rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
            mode === 'image' ? 'bg-primary text-white shadow-md' : 'bg-white ring-1 ring-border hover:bg-surface'
          }`}
        >
          📸 Upload Photo
        </button>
      </div>

      {mode === 'text' ? (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="e.g., 2 aloo parathas with curd and butter, a cup of chai"
            rows={4}
            className="w-full rounded-xl bg-surface p-4 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary resize-none"
          />
          <button
            onClick={analyze}
            disabled={analyzing || !textInput.trim()}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-white font-semibold hover:bg-primary-dark transition-all disabled:opacity-50"
          >
            {analyzing ? '✦ Analyzing...' : '✦ Analyze Meal'}
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border p-12 cursor-pointer hover:border-primary transition-colors">
            <span className="text-5xl">📸</span>
            <p className="mt-4 font-semibold">Click to upload a food photo</p>
            <p className="text-sm text-muted mt-1">JPG, PNG, WEBP accepted</p>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>
      )}

      {analyzing && (
        <div className="mt-8 rounded-2xl bg-white p-12 shadow-sm ring-1 ring-border text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-light animate-pulse">
            <span className="text-3xl">🧠</span>
          </div>
          <p className="mt-4 font-semibold">AI is analyzing your meal...</p>
          <p className="text-sm text-muted">Identifying ingredients and calculating nutrition</p>
        </div>
      )}

      {result && (
        <div className="mt-8 space-y-6 animate-slide-up">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Analysis Results</h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary-dark">
                {(result.confidence * 100).toFixed(0)}% confidence
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="rounded-xl bg-surface p-4 text-center">
                <p className="text-3xl font-bold text-primary">{result.calories}</p>
                <p className="text-xs text-muted mt-1">Calories</p>
              </div>
              <div className="rounded-xl bg-surface p-4 text-center">
                <p className="text-3xl font-bold">{result.protein}g</p>
                <p className="text-xs text-muted mt-1">Protein</p>
              </div>
              <div className="rounded-xl bg-surface p-4 text-center">
                <p className="text-3xl font-bold">{result.carbs}g</p>
                <p className="text-xs text-muted mt-1">Carbs</p>
              </div>
              <div className="rounded-xl bg-surface p-4 text-center">
                <p className="text-3xl font-bold">{result.fats}g</p>
                <p className="text-xs text-muted mt-1">Fats</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-surface">
              <div><span className="text-xs text-muted">Sugar</span><p className="font-semibold">{result.sugar}g</p></div>
              <div><span className="text-xs text-muted">Sodium</span><p className="font-semibold">{result.sodium}mg</p></div>
              <div><span className="text-xs text-muted">Fiber</span><p className="font-semibold">{result.fiber}g</p></div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-muted">Estimated Portion</p>
              <p className="font-semibold">{result.portion}</p>
            </div>

            <h3 className="font-semibold mb-3">Food Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 font-medium">Item</th>
                    <th className="text-right py-2 font-medium">Cal</th>
                    <th className="text-right py-2 font-medium">P</th>
                    <th className="text-right py-2 font-medium">C</th>
                    <th className="text-right py-2 font-medium">F</th>
                  </tr>
                </thead>
                <tbody>
                  {result.breakdown.map((item, i) => (
                    <tr key={i} className="border-b border-border/50">
                      <td className="py-2.5">{item.name}</td>
                      <td className="text-right py-2.5">{item.calories}</td>
                      <td className="text-right py-2.5">{item.protein}g</td>
                      <td className="text-right py-2.5">{item.carbs}g</td>
                      <td className="text-right py-2.5">{item.fats}g</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
            <h3 className="font-semibold mb-3">💡 Healthier Suggestions</h3>
            <ul className="space-y-2">
              {result.suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-primary mt-0.5">✦</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-white font-semibold shadow-md hover:bg-primary-dark transition-all">
            + Add to Daily Log
          </button>
        </div>
      )}
    </div>
  )
}
