import React from 'react'

export default function DataTable({summary}){
  const cols = summary.sample.columns
  const rows = summary.sample.rows

  return (
    <div className="card">
      <h3 className="section-title">Data Table (first 50 rows)</h3>
      <div className="overflow-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="opacity-80 text-xs">
            <tr>
              {cols.map(c => <th key={c} className="p-2 whitespace-nowrap">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx)=>(
              <tr key={idx} className="border-t border-white/10">
                {cols.map(c => <td key={c} className="p-2 whitespace-nowrap">{r[c]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
