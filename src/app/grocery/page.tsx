'use client'

import { useState } from 'react'

const initialItems = [
  { name: 'Spinach', qty: 200, unit: 'g', category: 'Veggies', checked: false },
  { name: 'Tomatoes', qty: 3, unit: 'pcs', category: 'Veggies', checked: false },
  { name: 'Onions', qty: 2, unit: 'pcs', category: 'Veggies', checked: false },
  { name: 'Bell Peppers', qty: 2, unit: 'pcs', category: 'Veggies', checked: false },
  { name: 'Broccoli', qty: 1, unit: 'head', category: 'Veggies', checked: false },
  { name: 'Greek Yogurt', qty: 500, unit: 'g', category: 'Dairy', checked: false },
  { name: 'Milk', qty: 1, unit: 'L', category: 'Dairy', checked: false },
  { name: 'Paneer', qty: 200, unit: 'g', category: 'Dairy', checked: false },
  { name: 'Cheddar Cheese', qty: 100, unit: 'g', category: 'Dairy', checked: false },
  { name: 'Chicken Breast', qty: 500, unit: 'g', category: 'Proteins', checked: false },
  { name: 'Eggs', qty: 12, unit: 'pcs', category: 'Proteins', checked: false },
  { name: 'Tofu', qty: 200, unit: 'g', category: 'Proteins', checked: false },
  { name: 'Chickpeas (canned)', qty: 1, unit: 'can', category: 'Proteins', checked: false },
  { name: 'Brown Rice', qty: 1, unit: 'kg', category: 'Grains', checked: false },
  { name: 'Whole Wheat Atta', qty: 2, unit: 'kg', category: 'Grains', checked: false },
  { name: 'Oats', qty: 500, unit: 'g', category: 'Grains', checked: false },
  { name: 'Quinoa', qty: 250, unit: 'g', category: 'Grains', checked: false },
  { name: 'Olive Oil', qty: 250, unit: 'ml', category: 'Grains', checked: false },
]

const categories = ['Veggies', 'Dairy', 'Proteins', 'Grains'] as const
const categoryIcons: Record<string, string> = {
  Veggies: '🥬', Dairy: '🥛', Proteins: '🥩', Grains: '🌾',
}

export default function GroceryPage() {
  const [items, setItems] = useState(initialItems)
  const [newItem, setNewItem] = useState('')

  const toggle = (name: string) => {
    setItems((prev) => prev.map((i) => (i.name === name ? { ...i, checked: !i.checked } : i)))
  }

  const updateQty = (name: string, delta: number) => {
    setItems((prev) =>
      prev.map((i) => (i.name === name ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
    )
  }

  const addItem = () => {
    if (!newItem.trim()) return
    setItems((prev) => [
      ...prev,
      { name: newItem, qty: 1, unit: 'pcs', category: 'Veggies', checked: false },
    ])
    setNewItem('')
  }

  const downloadPDF = () => {
    const content = items
      .filter((i) => !i.checked)
      .map((i) => `${i.name} — ${i.qty} ${i.unit} (${i.category})`)
      .join('\n')
    const blob = new Blob([`NutriSense AI - Grocery List\n\n${content}`], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'grocery-list.txt'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6 sm:p-10 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Grocery List</h1>
          <p className="text-muted mt-1">Auto-generated from your weekly meal plan</p>
        </div>
        <button
          onClick={downloadPDF}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm text-white font-semibold hover:bg-primary-dark transition-all shadow-md"
        >
          ⬇ Download List
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
          placeholder="Add an item..."
          className="flex-1 rounded-xl bg-white px-4 py-2.5 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={addItem}
          className="rounded-xl bg-primary px-6 py-2.5 text-sm text-white font-semibold hover:bg-primary-dark transition-all"
        >
          + Add
        </button>
      </div>

      {categories.map((cat) => {
        const catItems = items.filter((i) => i.category === cat)
        if (catItems.length === 0) return null
        return (
          <div key={cat} className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{categoryIcons[cat]}</span>
              <h3 className="font-semibold">{cat}</h3>
              <span className="text-xs text-muted">({catItems.length})</span>
            </div>
            <div className="space-y-1">
              {catItems.map((item) => (
                <div
                  key={item.name}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                    item.checked ? 'bg-surface/50 opacity-50' : 'bg-white shadow-sm ring-1 ring-border'
                  }`}
                >
                  <button
                    onClick={() => toggle(item.name)}
                    className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${
                      item.checked
                        ? 'border-primary bg-primary text-white'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    {item.checked && '✓'}
                  </button>
                  <span className={`flex-1 text-sm font-medium ${item.checked ? 'line-through' : ''}`}>
                    {item.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.name, -1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-sm hover:bg-primary-light transition-all"
                    >
                      −
                    </button>
                    <span className="min-w-[3rem] text-center text-sm font-semibold">
                      {item.qty} {item.unit}
                    </span>
                    <button
                      onClick={() => updateQty(item.name, 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-sm hover:bg-primary-light transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      <div className="mt-8 rounded-2xl bg-gradient-to-br from-accent to-accent-dark p-6 text-white shadow-sm">
        <div className="flex items-start gap-4">
          <span className="text-3xl">🤖</span>
          <div>
            <h3 className="font-semibold">AI Suggestion</h3>
            <p className="mt-1 text-sm opacity-90">
              Based on your weekly meal plan, adding mushrooms and zucchini would round out
              your vegetable intake. Consider swapping one grain option for sweet potatoes
              for more vitamin A.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
