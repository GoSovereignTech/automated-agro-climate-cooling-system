import React from 'react'

// Placeholder topology preview. Real version renders an actual 2D
// layout generated from the polygon + DEM + wind data (Step 4 of the
// spec's output/export flow). Until that algorithm exists, this shows
// a static concept-art panel + legend so the tab isn't empty.
// Swap CONCEPT_ART_SRC for a real file once it's added under /assets.
const CONCEPT_ART_SRC = '/assets/concept-art/corridor-layout.jpg'

export default function CadView() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 text-xs text-neutral-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Bamboo Walls
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-lime-400" /> Fruit Core
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> Airflow
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Grazing Route
        </span>
        <span className="ml-auto font-mono text-neutral-600">Grid: 0.2m/px</span>
      </div>

      <div className="relative aspect-video rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ backgroundImage: `url('${CONCEPT_ART_SRC}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 text-[11px] font-mono text-neutral-300 bg-neutral-950/70 px-2 py-1 rounded">
          Venturi Fluid Accelerator Map — Island Ø 80–120m
        </div>
      </div>

      <p className="text-xs text-neutral-500">
        Design note: open paths use zero asphalt or concrete to avoid
        night-time heat retention. Surfaces are compressed laterite clay.
      </p>
    </div>
  )
}
