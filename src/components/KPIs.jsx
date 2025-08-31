import React from 'react'

export default function KPIs({summary}){
  const rows = summary?.meta?.rows ?? 0
  const avgRange = Math.round(summary?.avg_range?.overall_avg_range || 0)
  const medRange = Math.round(summary?.avg_range?.overall_median_range || 0)
  const makes = (summary?.top_makes || []).length

  const card = (title, value, sub) => (
    <div className="card">
      <div className="text-sm opacity-80">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
      {sub && <div className="text-xs opacity-70 mt-1">{sub}</div>}
    </div>
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {card('Total Records', rows.toLocaleString())}
      {card('Average Range (km)', avgRange)}
      {card('Median Range (km)', medRange)}
      {card('Distinct Top Makes', makes, 'Top 10 by count')}
    </div>
  )
}
