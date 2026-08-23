import React from 'react'

// New-project intake form. Three fields only — name, GPS, description —
// per the spec's goal of keeping this easy for a jr/mid/senior country
// administrator to fill in from a phone. GPS is a plain text field for
// now ("13.5748 N, 2.4214 W"); swapping this for a click-to-drop map pin
// or draw-a-polygon control (per the spec's Step 1) is the natural next
// upgrade and doesn't require touching anything outside this file.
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
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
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
