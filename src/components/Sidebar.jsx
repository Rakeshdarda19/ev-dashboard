import React from 'react'

const items = [
  { id: 'overview', label: 'Overview' },
  { id: 'trends', label: 'Trends by Year' },
  { id: 'makers', label: 'Top Manufacturers' },
  { id: 'types', label: 'BEV vs PHEV' },
  { id: 'range', label: 'Range Insights' },
  { id: 'geo', label: 'Geography' },
  { id: 'data', label: 'Data Table' },
]

export default function Sidebar() {
  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    // fixed to viewport; z-40 keeps it above the main content
    <aside
      className="fixed top-0 left-0 z-40 h-screen w-64 p-6
                 bg-gradient-to-b from-indigo-700 via-purple-600 to-pink-600
                 text-white shadow-lg overflow-y-auto"
    >
      <div className="mb-8">
        <div className="text-2xl font-bold">EV Analytics</div>
      </div>

      <nav className="space-y-2">
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => go(it.id)}
            className="w-full text-left py-3 px-3 rounded-lg
                       bg-white/10 hover:bg-white/15 active:bg-white/20"
          >
            {it.label}
          </button>
        ))}
      </nav>

    </aside>
  )
}
