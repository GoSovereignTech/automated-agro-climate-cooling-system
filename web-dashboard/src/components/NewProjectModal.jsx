import React from 'react'
import { COUNTRIES } from '../data/regionSpecies.js'

// New-project intake form. Country + hectares were added so the
// simulated engine (estimate.js + regionSpecies.js) has something real
// to key off of, without asking the administrator for anything harder
// than a dropdown and a number.
export default function NewProjectModal({
  value,
  onChange,
  onSubmit,
  onCancel,
  isHarvesting,
  harvestStep,
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Set Up Regional Context</h3>
          <button
            type="button"
            onClick={onCancel}
            className="text-neutral-500 hover:text-white"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1">
              Project Target Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ouahigouya Area C"
              value={value.name}
              onChange={(e) => onChange({ ...value, name: e.target.value })}
              className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-xs focus:outline-none focus:border-emerald-500 text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1">
                Country
              </label>
              <select
                value={value.country}
                onChange={(e) => onChange({ ...value, country: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-xs focus:outline-none focus:border-emerald-500 text-white"
              >
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1">
                Area (hectares)
              </label>
              <input
                type="number"
                min="1"
                required
                value={value.hectares}
                onChange={(e) => onChange({ ...value, hectares: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-xs focus:outline-none focus:border-emerald-500 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1">
              Target GPS Center
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 13.5748 N, 2.4214 W"
              value={value.gps}
              onChange={(e) => onChange({ ...value, gps: e.target.value })}
              className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-xs font-mono focus:outline-none focus:border-emerald-500 text-emerald-400"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1">
              Description / Core Vulnerability
            </label>
            <textarea
              rows={2}
              placeholder="Heat risk mitigation for village boundary area..."
              value={value.desc}
              onChange={(e) => onChange({ ...value, desc: e.target.value })}
              className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-xs focus:outline-none focus:border-emerald-500 text-white"
            />
          </div>

          <button
            type="submit"
            disabled={isHarvesting}
            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-neutral-950 font-semibold rounded-lg text-xs tracking-wide transition-all"
          >
            {isHarvesting ? harvestStep || 'Harvesting Telemetry...' : 'Harvest Satellite Data'}
          </button>
        </form>
      </div>
    </div>
  )
}
