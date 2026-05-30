import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden px-6 pt-20 pb-24 sm:px-12 lg:px-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-light/50 via-white to-accent-light/50" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center lg:flex-row lg:text-left lg:items-center lg:justify-between gap-12">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-medium text-primary-dark mb-6">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                AI-Powered Nutrition Analysis
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                Know What&apos;s on Your{' '}
                <span className="text-primary">Plate</span>
              </h1>
              <p className="mt-4 text-lg text-muted leading-relaxed max-w-lg">
                Snap a photo or describe your meal. NutriSense AI instantly analyzes
                calories, macros, and micronutrients — helping you eat smarter every day.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/analyze"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-white font-semibold text-lg shadow-lg hover:bg-primary-dark transition-all hover:shadow-xl"
                >
                  ✦ Analyze Meal
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-white px-8 py-4 font-semibold text-lg hover:bg-surface transition-all"
                >
                  ◉ View Dashboard
                </Link>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-border animate-float">
                  <span className="text-4xl">🍽️</span>
                  <p className="mt-2 text-sm font-semibold">Meal Snap</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-border animate-float" style={{ animationDelay: '0.5s' }}>
                  <span className="text-4xl">🤖</span>
                  <p className="mt-2 text-sm font-semibold">AI Analysis</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-border animate-float" style={{ animationDelay: '1s' }}>
                  <span className="text-4xl">📊</span>
                  <p className="mt-2 text-sm font-semibold">Insights</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-border animate-float" style={{ animationDelay: '1.5s' }}>
                  <span className="text-4xl">🥗</span>
                  <p className="mt-2 text-sm font-semibold">Healthier You</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-12 lg:px-20 bg-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-center">
            How It Works
          </h2>
          <p className="mt-2 text-muted text-center max-w-lg mx-auto">
            Three simple steps to smarter nutrition
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { step: '01', icon: '📝', title: 'Describe or Snap', desc: 'Type what you ate or upload a photo of your meal.' },
              { step: '02', icon: '🧠', title: 'AI Analyzes', desc: 'Our engine identifies food items, portions, and nutrition data.' },
              { step: '03', icon: '📈', title: 'Get Insights', desc: 'View calories, macros, micronutrients, and healthier swaps.' },
            ].map((item) => (
              <div key={item.step} className="group rounded-2xl bg-surface p-8 text-center hover:shadow-lg hover:ring-2 hover:ring-primary/20 transition-all">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary-dark">
                  {item.step}
                </span>
                <p className="mt-4 text-4xl">{item.icon}</p>
                <h3 className="mt-4 font-semibold text-lg">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">Ready to Transform Your Nutrition?</h2>
          <p className="mt-2 text-muted max-w-lg mx-auto">
            Join thousands making smarter food choices with AI.
          </p>
          <Link
            href="/analyze"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-4 text-white font-semibold shadow-lg hover:bg-primary-dark transition-all"
          >
            ✦ Start Analyzing Now
          </Link>
        </div>
      </section>
    </div>
  )
}
