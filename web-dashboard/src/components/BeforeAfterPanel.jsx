import React, { useMemo, useState } from 'react'
import { Wind, Droplet, Bot, Clock, DollarSign } from 'lucide-react'
import { parseGPS, buildSatelliteUrl } from '../lib/geo.js'
import { computeSiteEstimate } from '../lib/estimate.js'

// The core "will a country leader understand this" view: a real satellite
// photo of the actual site (auto-fetched from the GPS the administrator
// entered — no upload needed), toggled against a schematic showing the
// proposed corridor + fruit-tree-island layout on the same image.
//
// The schematic's island positions are procedurally generated (seeded by
// the site's coordinates, so a given project always looks the same) —
// they illustrate the DESIGN PATTERN, not a survey-accurate placement.
// That distinction matters once this is shown to an actual official, so
// it stays visible in the UI rather than being a footnote.

function seededFraction(seed, salt = 0) {
  let hash = 0
  const str = String(seed) + ':' + salt
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash % 1000) / 1000
}

function generateIslands(seed, count, width, height) {
  return Array.from({ length: count }, (_, i) => {
    const fx = seededFraction(seed, i * 2)
    const fy = seededFraction(seed, i * 2 + 1)
    return {
      cx: Math.round(width * 0.15 + fx * width * 0.7),
      cy: Math.round(height * 0.2 + fy * height * 0.6),
      r: 22 + Math.round(seededFraction(seed, i * 3) * 14),
    }
  })
}

export default function BeforeAfterPanel({ project }) {
  const [mode, setMode] = useState('before') // 'before' | 'after'
  const coords = useMemo(() => parseGPS(project.gps), [project.gps])
  const estimate = useMemo(
    () => computeSiteEstimate({ hectares: project.hectares, gps: project.gps }),
    [project.hectares, project.gps]
  )

  const width = 900
  const height = 480
  const satelliteUrl = coords ? buildSatelliteUrl({ ...coords, width, height }) : null
  const islandCount = Math.max(3, Math.min(8, Math.round((project.hectares || 480) / 60)))
  const islands = useMemo(
    () => generateIslands(project.gps || project.name, islandCount, width, height),
    [project.gps, project.name, islandCount]
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-amber-400/80 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5 w-fit">
        Simulated layout — illustrates the design pattern, not a surveyed placement
      </div>

      <div className="flex items-center gap-2">
        {['before', 'after'].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-lg border transition-colors ${
              mode === m
                ? 'bg-emerald-500 text-neutral-950 border-emerald-500'
                : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:border-neutral-700'
            }`}
          >
            {m === 'before' ? 'Before — Existing Site' : 'After — Proposed Design'}
          </button>
        ))}
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900" style={{ aspectRatio: `${width}/${height}` }}>
        {satelliteUrl ? (
          <img
            src={satelliteUrl}
            alt="Site satellite basemap"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-neutral-500 text-center px-6">
            Enter a parseable GPS coordinate (e.g. "13.5748 N, 2.4214 W") on this
            project to load its real satellite basemap.
          </div>
        )}

        {mode === 'after' && (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#34d399" />
              </marker>
            </defs>

            {/* Prevailing wind corridor */}
            <path
              d={`M 0 ${height * 0.5} C ${width * 0.3} ${height * 0.35}, ${width * 0.5} ${height * 0.55}, ${width} ${height * 0.45}`}
              stroke="#34d399"
              strokeWidth="6"
              strokeDasharray="2 10"
              strokeLinecap="round"
              fill="none"
              markerEnd="url(#arrow)"
              opacity="0.85"
            />

            {/* Water / moisture routing */}
            <path
              d={`M ${width * 0.1} ${height * 0.85} Q ${width * 0.4} ${height * 0.7}, ${width * 0.7} ${height * 0.8} T ${width * 0.95} ${height * 0.75}`}
              stroke="#38bdf8"
              strokeWidth="3"
              fill="none"
              opacity="0.8"
            />

            {/* Fruit-tree islands, bamboo-ringed */}
            {islands.map((isl, i) => (
              <g key={i}>
                <circle cx={isl.cx} cy={isl.cy} r={isl.r + 8} fill="none" stroke="#a3e635" strokeWidth="2" strokeDasharray="3 4" opacity="0.7" />
                <circle cx={isl.cx} cy={isl.cy} r={isl.r} fill="#34d399" opacity="0.35" />
              </g>
            ))}
          </svg>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-neutral-200 bg-neutral-950/75 px-3 py-2 rounded-lg">
          {mode === 'before' ? (
            <span className="flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-neutral-400" /> No engineered corridor — full ambient exposure
            </span>
          ) : (
            <>
              <span className="flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-emerald-400" /> {estimate.corridorWidthM}m cooling corridor
              </span>
              <span className="flex items-center gap-1.5">
                <Droplet className="w-3.5 h-3.5 text-sky-400" /> Moisture-routed drainage
              </span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatChip icon={Bot} label="Robot Fleet" value={`${estimate.robotFleetSize} units`} />
        <StatChip icon={Clock} label="Deployment" value={`${estimate.deploymentDays} days`} />
        <StatChip icon={DollarSign} label="Est. Cost" value={`$${estimate.costUsd.toLocaleString()}`} />
      </div>
    </div>
  )
}

function StatChip({ icon: Icon, label, value }) {
  return (
    <div className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-xl flex items-center gap-3">
      <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-neutral-500">{label}</div>
        <div className="text-sm font-semibold text-white">{value}</div>
      </div>
    </div>
  )
}
