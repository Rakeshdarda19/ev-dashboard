import React from 'react'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

export default function Charts({summary}){
  const byYear = summary.by_year
  const topMakes = summary.top_makes
  const typeDist = summary.type_dist
  const rangeByMake = summary.range_by_make
  const byCounty = summary.by_county
  const byCity = summary.by_city

  const COLORS = ['#6366F1','#A78BFA','#F59E0B','#10B981','#EC4899','#22D3EE','#84CC16','#F97316','#06B6D4','#EAB308']

  return (
    <div className="space-y-6">

      <section id="trends" className="card">
        <h3 className="section-title">Trends by Year</h3>
        <div style={{height:320}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={byYear}>
              <CartesianGrid stroke="#ffffff20" strokeDasharray="3 3" />
              <XAxis dataKey="Model Year" stroke="#fff"/>
              <YAxis stroke="#fff"/>
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#60A5FA" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section id="makers" className="card">
        <h3 className="section-title">Top Manufacturers (by registrations)</h3>
        <div style={{height:320}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topMakes}>
              <CartesianGrid stroke="#ffffff20" />
              <XAxis dataKey="Make" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip />
              <Bar dataKey="count" radius={[8,8,0,0]}>
                {topMakes.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section id="types" className="card">
        <h3 className="section-title">BEV vs PHEV</h3>
        <div style={{height:320}}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={typeDist} dataKey="count" nameKey="Electric Vehicle Type" cx="50%" cy="50%" outerRadius={100} label>
                {typeDist.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section id="range" className="card">
        <h3 className="section-title">Average Range by Make (Top 10)</h3>
        <div style={{height:320}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rangeByMake}>
              <CartesianGrid stroke="#ffffff20" />
              <XAxis dataKey="Make" stroke="#fff"/>
              <YAxis stroke="#fff"/>
              <Tooltip />
              <Bar dataKey="avg_range" radius={[8,8,0,0]}>
                {rangeByMake.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section id="geo" className="card">
        <h3 className="section-title">Geographic Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div style={{height:300}} className="card">
            <h4 className="mb-2 font-medium">Top Counties</h4>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={byCounty}>
                <CartesianGrid stroke="#ffffff20" />
                <XAxis dataKey="County" stroke="#fff"/>
                <YAxis stroke="#fff"/>
                <Tooltip />
                <Bar dataKey="count" radius={[8,8,0,0]}>
                  {byCounty.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{height:300}} className="card">
            <h4 className="mb-2 font-medium">Top Cities</h4>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={byCity}>
                <CartesianGrid stroke="#ffffff20" />
                <XAxis dataKey="City" stroke="#fff"/>
                <YAxis stroke="#fff"/>
                <Tooltip />
                <Bar dataKey="count" radius={[8,8,0,0]}>
                  {byCity.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

    </div>
  )
}
