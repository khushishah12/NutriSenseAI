'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  { href: '/', label: 'Home', icon: '◈' },
  { href: '/analyze', label: 'Analyzer', icon: '◎' },
  { href: '/dashboard', label: 'Dashboard', icon: '◉' },
  { href: '/goals', label: 'Goals', icon: '◇' },
  { href: '/history', label: 'History', icon: '▣' },
  { href: '/fasting', label: 'Fasting', icon: '○' },
  { href: '/grocery', label: 'Grocery', icon: '⊡' },
  { href: '/chatbot', label: 'Coach', icon: '☰' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-lg ring-1 ring-border md:hidden"
      >
        <span className="text-lg">{open ? '✕' : '☰'}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 flex h-full w-64 flex-col bg-white/90 backdrop-blur-xl border-r border-border transition-transform duration-300 md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center gap-3 px-6 pt-6 pb-4 border-b border-border">
          <span className="text-2xl">✦</span>
          <div>
            <h1 className="text-lg font-bold tracking-tight">NutriSense AI</h1>
            <p className="text-xs text-muted">Smart Nutrition</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-primary-light text-primary-dark'
                    : 'text-foreground hover:bg-surface'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="px-6 py-4 border-t border-border">
          <p className="text-xs text-muted">NutriSense AI v1.0</p>
        </div>
      </aside>
    </>
  )
}
