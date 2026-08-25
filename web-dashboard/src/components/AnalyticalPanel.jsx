import React from 'react'
import { TrendingDown, Wind, Droplet, Activity } from 'lucide-react'
import StatCard from './StatCard.jsx'
import { computeSiteEstimate } from '../lib/estimate.js'
import { getSpecies } from '../data/regionSpecies.js'

// Numbers here now come from estimate.js (simulated, seeded by this
// project's hectares + GPS) instead of a single hardcoded reference set.
// Species come from regionSpecies.js, keyed by the project's country.
export default function AnalyticalPanel({ project }) {
  const estimate = computeSiteEstimate({ hectares: project.hectares, gps: project.gps })
  const species = getSpecies(project.country)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-amber-400/80 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5 w-fit">
        Simulated estimate — not yet backed by live DEM / wind-rose data
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={TrendingDown}
          label="Calculated Cooling"
          value={`${estimate.coolingDeltaC}°C`}
          sublabel="Target delta, ambient variance"
        />
        <StatCard
          icon={Wind}
          label="Venturi Main Corridor"
          value={`${estimate.corridorWidthM} m`}
          sublabel="Based on 15:1 clearance rule"
        />
        <StatCard
          icon={Droplet}
          label="Daily Transpiration"
          value={`${(estimate.transpirationLpd / 1e6).toFixed(2)}M L`}
          sublabel="Sized via Penman-Monteith"
        />
        <StatCard
          icon={Activity}
          label="Forage Transit Corridor"
          value="Open Path"
          sublabel="Integrated transhumance route"
        />
      </div>

      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-white mb-3">
          Synthesized Agroforestry Arrangement Rules
        </h3>
        <ul className="space-y-3 text-sm text-neutral-400">
          <li>
            <span className="text-emerald-400 font-medium">Rule 2 — 2.5:1 Venturi contraction entry.</span>{' '}
            Windward collection gates scale at 300m entries, converging into a{' '}
            {estimate.corridorWidthM}m channel throat to accelerate flow.
          </li>
          <li>
            <span className="text-emerald-400 font-medium">Rule 8 — Conditional shallow center drainage.</span>{' '}
            Where humidity is below threshold, native stream alignment adds up
            to +1°C of evaporative cooling safely.
          </li>
          <li>
            <span className="text-emerald-400 font-medium">Island layer clustering.</span>{' '}
            Dense core fruit-tree nodes ringed by three outer perimeter walls
            of clump bamboo.
          </li>
        </ul>
      </div>

      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-white mb-1">Staggered Canopy Yield</h3>
        <p className="text-xs text-neutral-500 mb-3">Species set for {project.country || 'Mali'}</p>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
            <div className="text-neutral-500 mb-1">Early</div>
            <div className="text-white font-medium">{species.early}</div>
          </div>
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
            <div className="text-neutral-500 mb-1">Mid</div>
            <div className="text-white font-medium">{species.mid}</div>
          </div>
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
            <div className="text-neutral-500 mb-1">Late</div>
            <div className="text-white font-medium">{species.late}</div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs">
          <span className="text-neutral-500">Total Implementation Cost (simulated)</span>
          <span className="text-emerald-400 font-mono font-semibold">
            ${estimate.costUsd.toLocaleString()}{' '}
            <span className="text-neutral-600">(excl. water catchment capex)</span>
          </span>
        </div>
      </div>
    </div>
  )
}
