'use client'

import { useState } from 'react'

const mealsData = [
  { name: 'Aloo Paratha & Curd', calories: 518, protein: 18, carbs: 73, fats: 20, date: '2026-05-30', mood: '😊', category: 'Breakfast' },
  { name: 'Chicken Biryani', calories: 720, protein: 35, carbs: 85, fats: 24, date: '2026-05-30', mood: '😋', category: 'Lunch' },
  { name: 'Mixed Fruit Bowl', calories: 120, protein: 2, carbs: 30, fats: 1, date: '2026-05-30', mood: '😌', category: 'Snack' },
  { name: 'Dal Khichdi', calories: 350, protein: 14, carbs: 62, fats: 8, date: '2026-05-29', mood: '😊', category: 'Dinner' },
  { name: 'Masala Dosa', calories: 340, protein: 8, carbs: 58, fats: 12, date: '2026-05-29', mood: '😊', category: 'Breakfast' },
  { name: 'Paneer Butter Masala', calories: 420, protein: 22, carbs: 18, fats: 32, date: '2026-05-28', mood: '😋', category: 'Lunch' },
  { name: 'Oats Upma', calories: 280, protein: 10, carbs: 48, fats: 6, date: '2026-05-28', mood: '😌', category: 'Breakfast' },
  { name: 'Grilled Chicken Salad', calories: 310, protein: 38, carbs: 12, fats: 14, date: '2026-05-27', mood: '😊', category: 'Lunch' },
  { name: 'Idli Sambar', calories: 260, protein: 10, carbs: 52, fats: 4, date: '2026-05-27', mood: '😊', category: 'Breakfast' },
  { name: 'Egg Curry & Rice', calories: 480, protein: 24, carbs: 58, fats: 18, date: '2026-05-26', mood: '😋', category: 'Dinner' },
]

const moods = ['All', '😊', '😋', '😌']
const categories = ['All', 'Breakfast', 'Lunch', 'Snack', 'Dinner']

export default function HistoryPage() {
  const [filter, setFilter] = useState('All')
  const [catFilter, setCatFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = mealsData.filter((m) => {
    const matchMood = filter === 'All' || m.mood === filter
    const matchCat = catFilter === 'All' || m.category === catFilter
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase())
    return matchMood && matchCat && matchSearch
  })

  const totalCal = filtered.reduce((s, m) => s + m.calories, 0)

  const exportCSV = () => {
    const header = 'Food,Calories,Protein,Carbs,Fats,Date,Mood,Category\n'
    const rows = filtered.map((m) =>
      `${m.name},${m.calories},${m.protein},${m.carbs},${m.fats},${m.date},${m.mood},${m.category}`
    ).join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'nutrition-history.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6 sm:p-10 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Food History</h1>
          <p className="text-muted mt-1">{mealsData.length} meals logged</p>
        </div>
        <button
          onClick={exportCSV}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm text-white font-semibold hover:bg-primary-dark transition-all shadow-md"
        >
          ⬇ Export CSV
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-4 mb-8">
        {[
          { label: 'Total Calories', value: `${totalCal}`, icon: '🔥' },
          { label: 'Avg/Meal', value: `${Math.round(totalCal / filtered.length || 0)}`, icon: '📊' },
          { label: 'Best Day', value: 'May 30', icon: '🏆' },
          { label: 'Streak', value: '5 days', icon: '🔥' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-border">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted">{s.label}</p>
              <span>{s.icon}</span>
            </div>
            <p className="mt-1 text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          placeholder="Search meals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-xl bg-white px-4 py-2.5 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary"
        />
        <div className="flex gap-2">
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="rounded-xl bg-white px-4 py-2.5 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary"
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <div className="flex gap-1">
            {moods.map((m) => (
              <button
                key={m}
                onClick={() => setFilter(m)}
                className={`h-9 w-9 rounded-lg text-sm transition-all ${
                  filter === m ? 'bg-primary text-white' : 'bg-white ring-1 ring-border hover:bg-surface'
                }`}
              >
                {m === 'All' ? 'All' : m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white shadow-sm ring-1 ring-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface/50">
                <th className="text-left py-3 px-4 font-medium">Food</th>
                <th className="text-right py-3 px-4 font-medium">Calories</th>
                <th className="text-right py-3 px-4 font-medium">Protein</th>
                <th className="text-right py-3 px-4 font-medium">Carbs</th>
                <th className="text-right py-3 px-4 font-medium">Fats</th>
                <th className="text-right py-3 px-4 font-medium">Date</th>
                <th className="text-center py-3 px-4 font-medium">Mood</th>
                <th className="text-left py-3 px-4 font-medium">Category</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-surface/30 transition-colors">
                  <td className="py-3 px-4 font-medium">{m.name}</td>
                  <td className="text-right py-3 px-4">{m.calories}</td>
                  <td className="text-right py-3 px-4">{m.protein}g</td>
                  <td className="text-right py-3 px-4">{m.carbs}g</td>
                  <td className="text-right py-3 px-4">{m.fats}g</td>
                  <td className="text-right py-3 px-4 text-muted">{m.date}</td>
                  <td className="text-center py-3 px-4">{m.mood}</td>
                  <td className="py-3 px-4">
                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium">{m.category}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="p-8 text-center text-muted">No meals found matching your filters.</p>
        )}
      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">Trend — Daily Calories</h3>
        <div className="flex items-end justify-between gap-2 h-32">
          {['May 24', 'May 25', 'May 26', 'May 27', 'May 28', 'May 29', 'May 30'].map((d, i) => {
            const vals = [1650, 1900, 1480, 2100, 1750, 1980, 1358]
            return (
              <div key={d} className="flex flex-col items-center gap-1.5 flex-1">
                <div
                  className="w-full rounded-lg bg-primary/40"
                  style={{ height: `${(vals[i] / 2100) * 100}%`, minHeight: '12px' }}
                />
                <span className="text-[10px] text-muted rotate-45 origin-left whitespace-nowrap">{d.split(' ')[1]}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
