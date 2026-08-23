import React from 'react'
import { Wind, Shield, ChevronRight, MapPin, Layers } from 'lucide-react'

// Landing/marketing view. Swap HERO_IMAGE_SRC for the real concept art
// once it's added to /assets — keeping it as a named constant means
// there's exactly one line to change, instead of hunting through the
// JSX for a hardcoded URL.
const HERO_IMAGE_SRC = '/assets/concept-art/hero-corridor.jpg'

export default function Splash({ onEnter }) {
  return (
    <div className="relative min-h-screen bg-neutral-950 text-white font-sans overflow-x-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity scale-105"
        style={{ backgroundImage: `url('${HERO_IMAGE_SRC}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/80 to-neutral-950" />

      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-neutral-800/60">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <Wind className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-neutral-400">
              GoSovereignTech
            </span>
            <h1 className="text-lg font-serif tracking-tight text-white">Seeds of Sovereignty</h1>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs tracking-wider text-neutral-400">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-500" /> Open Source
          </span>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            For regional landscape planning administrators
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white leading-[1.1] tracking-tight">
            Lower ambient heat by{' '}
            <span className="text-emerald-400 underline decoration-emerald-500/50 underline-offset-8">
              2°C to 9°C
            </span>{' '}
            with venturi agroforestry.
          </h2>

          <p className="text-lg text-neutral-400 max-w-xl leading-relaxed">
            Combat heat stress and landscape degradation without foot patrols.
            Enter a site's coordinates and the console pulls elevation, wind,
            and rainfall data to lay out cooling corridors and fruit-tree
            islands automatically.
          </p>

          <div className="grid grid-cols-3 gap-4 border-y border-neutral-800/80 py-6 max-w-xl">
            <div>
              <div className="text-2xl font-serif text-emerald-400 font-bold">15:1</div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider mt-1">
                Aerodynamic clearance
              </div>
            </div>
            <div>
              <div className="text-2xl font-serif text-emerald-400 font-bold">480 ha</div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider mt-1">
                Reference scale
              </div>
            </div>
            <div>
              <div className="text-2xl font-serif text-emerald-400 font-bold">0</div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider mt-1">
                Manual field labor
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onEnter}
              className="group px-6 py-4 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold rounded-xl transition-all flex items-center gap-2 tracking-wide"
            >
              Access Automation Console
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="https://github.com/GoSovereignTech"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-medium rounded-xl transition-all text-sm tracking-wide"
            >
              View Repository Docs
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
                Engine Architecture
              </span>
            </div>
            <span className="text-[10px] font-mono bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded">
              v0.1
            </span>
          </div>

          <div className="space-y-4 font-mono text-xs">
            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
              <div className="text-neutral-400 flex items-center justify-between mb-1">
                <span>[01] INPUT REGION BOUNDS</span>
                <MapPin className="w-3 h-3 text-neutral-500" />
              </div>
              <div className="text-emerald-400">GPS / polygon input</div>
            </div>
            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
              <div className="text-neutral-400 flex items-center justify-between mb-1">
                <span>[02] SATELLITE DEM ANALYSIS</span>
                <Layers className="w-3 h-3 text-neutral-500" />
              </div>
              <div className="text-neutral-300">SRTM elevation + wind rose fetch</div>
            </div>
            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/60">
              <div className="text-neutral-400 flex items-center justify-between mb-1">
                <span>[03] MICROCLIMATE COUPLING</span>
                <Wind className="w-3 h-3 text-neutral-500" />
              </div>
              <div className="text-neutral-500">Layout algorithm — not yet wired up</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
