import React from 'react'

// Small reusable metric tile used across the Analytical panel.
// Keeping this separate means new metrics (e.g. once the real DEM/wind
// calculator is wired up) are a one-line addition, not copy-pasted markup.
export default function StatCard({ icon: Icon, label, value, sublabel }) {
  return (
    <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-2xl">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] uppercase tracking-wider text-neutral-500">{label}</span>
        {Icon && <Icon className="w-4 h-4 text-emerald-500" />}
      </div>
      <div className="text-2xl font-serif text-emerald-400 font-bold">{value}</div>
      {sublabel && <div className="text-xs text-neutral-500 mt-1">{sublabel}</div>}
    </div>
  )
}
