import React from 'react'
import { TrendingDown, Wind, Droplet, Activity } from 'lucide-react'
import StatCard from './StatCard.jsx'

// NOTE: the four numbers below (cooling delta, corridor width, daily
// transpiration, cost) are the reference-scale figures from the 480ha
// pitch spec, not a live calculation. The real version of this panel
// reads its numbers from the Step 3 site-generation algorithm output
// (DEM slope + wind rose + polygon area -> corridor/species layout) —
// wiring that up is backend work, not something this component needs
// to change to receive.
export default function AnalyticalPanel({ project }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={TrendingDown}
          label="Calculated Cooling"
          value="−5.4°C"
          sublabel="Target delta, ambient variance"
        />
        <StatCard
          icon={Wind}
          label="Venturi Main Corridor"
          value="150 m"
          sublabel="Based on 15:1 clearance rule"
        />
        <StatCard
          icon={Droplet}
          label="Daily Transpiration"
          value="32.64M L"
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
            Windward collection gates scale at 300m entries, converging into a
            120–150m channel throat to accelerate flow.
          </li>
          <li>
            <span className="text-emerald-400 font-medium">Rule 8 — Conditional shallow center drainage.</span>{' '}
            Where humidity is below threshold, native stream alignment adds up
            to +1°C of evaporative cooling safely.
          </li>
          <li>
            <span className="text-emerald-400 font-medium">Island layer clustering.</span>{' '}
            Dense core fruit-tree nodes (tamarind, marula) ringed by three
            outer perimeter walls of clump bamboo.
          </li>
        </ul>
      </div>

      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-white mb-3">Staggered Canopy Yield</h3>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
            <div className="text-neutral-500 mb-1">Early (Bamboo Shoots)</div>
            <div className="text-white font-medium">3 Months</div>
          </div>
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
            <div className="text-neutral-500 mb-1">Mid (Marula / Tamarind)</div>
            <div className="text-white font-medium">Balanced High</div>
          </div>
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
            <div className="text-neutral-500 mb-1">Late (Shea Canopy)</div>
            <div className="text-white font-medium">Staggered</div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs">
          <span className="text-neutral-500">Total Implementation Cost (reference scale)</span>
          <span className="text-emerald-400 font-mono font-semibold">
            $69,400 <span className="text-neutral-600">(excl. water catchment capex)</span>
          </span>
        </div>
      </div>
    </div>
  )
}
