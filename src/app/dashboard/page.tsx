import { CircularProgress } from '@/components/CircularProgress'
import { StatCard } from '@/components/UiCard'

export default function DashboardPage() {
  return (
    <div className="p-6 sm:p-10 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted mt-1">Today&apos;s nutrition overview</p>
        </div>
        <div className="rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary-dark">
          🔥 5-day streak
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border flex flex-col items-center justify-center lg:col-span-1">
          <p className="text-sm text-muted font-medium mb-3">Today&apos;s Calories</p>
          <CircularProgress value={1450} max={2100} label="1,450" sublabel="of 2,100 kcal" />
          <p className="mt-3 text-xs text-muted">🔥 650 kcal remaining</p>
        </div>

        <div className="lg:col-span-2 grid gap-4">
          <StatCard label="Protein" value="68" unit="g" icon="🥩" trend={{ up: true, text: '82% of goal' }} />
          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Carbs" value="180" unit="g" icon="🍚" trend={{ up: false, text: '72% of goal' }} />
            <StatCard label="Fats" value="45" unit="g" icon="🧈" trend={{ up: true, text: '56% of goal' }} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">Weekly Calories</h3>
          <div className="flex items-end justify-between gap-2 h-40">
            {[
              { day: 'Mon', cal: 1800, high: false },
              { day: 'Tue', cal: 2100, high: false },
              { day: 'Wed', cal: 1650, high: false },
              { day: 'Thu', cal: 1900, high: false },
              { day: 'Fri', cal: 2200, high: true },
              { day: 'Sat', cal: 1450, high: false },
              { day: 'Sun', cal: 0, high: false },
            ].map((d) => (
              <div key={d.day} className="flex flex-col items-center gap-2 flex-1">
                <div
                  className={`w-full rounded-lg ${d.high ? 'bg-primary' : 'bg-primary/30'} transition-all`}
                  style={{ height: `${(d.cal / 2200) * 100}%`, minHeight: d.cal ? '20px' : '0' }}
                />
                <span className="text-xs text-muted">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">Macro Distribution</h3>
          <div className="flex items-center justify-center gap-8">
            <div className="relative h-36 w-36">
              <svg viewBox="0 0 36 36" className="h-full w-full">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e4e4e7" strokeWidth="2.5" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#10b981" strokeWidth="2.5"
                  strokeDasharray={`${25 * 3.14} ${75 * 3.14}`} strokeDashoffset="-15" strokeLinecap="round"
                  transform="rotate(-90 18 18)" />
                <circle cx="18" cy="18" r="12.5" fill="none" stroke="#e4e4e7" strokeWidth="2.5" />
                <circle cx="18" cy="18" r="12.5" fill="none" stroke="#8b5cf6" strokeWidth="2.5"
                  strokeDasharray={`${40 * 2.48} ${60 * 2.48}`} strokeDashoffset="-10" strokeLinecap="round"
                  transform="rotate(-90 18 18)" />
                <circle cx="18" cy="18" r="9" fill="none" stroke="#e4e4e7" strokeWidth="2.5" />
                <circle cx="18" cy="18" r="9" fill="none" stroke="#f59e0b" strokeWidth="2.5"
                  strokeDasharray={`${35 * 1.77} ${65 * 1.77}`} strokeDashoffset="-5" strokeLinecap="round"
                  transform="rotate(-90 18 18)" />
              </svg>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Carbs', value: '40%', color: 'bg-primary' },
                { label: 'Protein', value: '25%', color: 'bg-accent' },
                { label: 'Fats', value: '35%', color: 'bg-amber-400' },
              ].map((m) => (
                <div key={m.label} className="flex items-center gap-2 text-sm">
                  <span className={`h-3 w-3 rounded-full ${m.color}`} />
                  <span className="text-muted">{m.label}</span>
                  <span className="font-semibold ml-auto">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">Meal Breakdown</h3>
          <div className="space-y-3">
            {[
              { name: 'Breakfast', cal: 420, color: 'bg-primary' },
              { name: 'Lunch', cal: 680, color: 'bg-accent' },
              { name: 'Snacks', cal: 180, color: 'bg-amber-400' },
              { name: 'Dinner', cal: 170, color: 'bg-blue-400' },
            ].map((m) => (
              <div key={m.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{m.name}</span>
                  <span className="font-semibold">{m.cal} kcal</span>
                </div>
                <div className="h-2 rounded-full bg-surface overflow-hidden">
                  <div className={`h-full rounded-full ${m.color}`} style={{ width: `${(m.cal / 1450) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">Streaks</h3>
          <div className="flex items-center gap-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div key={i} className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${
                i < 5 ? 'bg-primary text-white' : i === 5 ? 'bg-primary/50 text-white' : 'bg-surface text-muted'
              }`}>
                {d}
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">🔥 5 consecutive days logging</p>
          <div className="mt-4 rounded-xl bg-primary-light p-4">
            <p className="text-xs text-primary-dark font-semibold">🏆 Achievement</p>
            <p className="text-sm font-medium mt-1">Week Warrior — Logged all weekdays!</p>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-6 text-white shadow-sm">
          <span className="text-2xl">🧠</span>
          <h3 className="font-semibold mt-3">AI Tip of the Day</h3>
          <p className="mt-2 text-sm opacity-90 leading-relaxed">
            Starting your meal with a salad or vegetable-based soup can naturally reduce
            your overall calorie intake by up to 20% by increasing satiety.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm opacity-80">
            <span>✦</span>
            <span>Eat fiber first for better fullness</span>
          </div>
        </div>
      </div>
    </div>
  )
}
