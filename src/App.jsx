import React from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import KPIs from './components/KPIs'
import Charts from './components/Charts'
import DataTable from './components/DataTable'
import summary from './data/ev_summary.json'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      {/* fixed sidebar */}
      <Sidebar />

      {/* main content area: push right by sidebar width (w-64 -> ml-64) */}
      <div className="ml-64">
        {/* topbar sits above the scrollable content */}
        <Topbar />

        {/* scrollable area for all content: full height minus topbar.
            We use h-[calc(100vh-64px)] if topbar is ~64px tall; change if your topbar height differs. */}
        <main className="h-[calc(100vh-64px)] overflow-y-auto p-6 space-y-6">
          <section id="overview">
            <KPIs summary={summary} />
          </section>

          <section id="trends">
            {/* Charts component contains the 'trends', 'makers', 'types', 'range', 'geo' sections */}
            <Charts summary={summary} />
          </section>

          <section id="data">
            <DataTable summary={summary} />
          </section>
        </main>
      </div>
    </div>
  )
}
