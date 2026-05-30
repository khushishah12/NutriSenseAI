export function UiCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border ${className}`}>
      {children}
    </div>
  )
}

export function UiCardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">{children}</h3>
}

export function StatCard({ label, value, unit, icon, trend }: {
  label: string; value: string; unit?: string; icon?: string; trend?: { up: boolean; text: string }
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted font-medium">{label}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight">
            {value}
            {unit && <span className="text-sm font-normal text-muted ml-1">{unit}</span>}
          </p>
          {trend && (
            <p className={`mt-1 text-xs ${trend.up ? 'text-primary' : 'text-red-500'}`}>
              {trend.up ? '↑' : '↓'} {trend.text}
            </p>
          )}
        </div>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
    </div>
  )
}
