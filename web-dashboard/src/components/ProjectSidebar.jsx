import React from 'react'
import { Plus, Folder } from 'lucide-react'

// Left nav: the administrator's list of projects, plus the entry point
// for creating a new one. Selection and creation are lifted up to
// Dashboard.jsx so this stays a pure "display + fire callback" component.
export default function ProjectSidebar({ projects, selectedProjectId, onSelect, onNewProject }) {
  return (
    <aside className="w-72 shrink-0 border-r border-neutral-800/80 bg-neutral-950/60 p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
          <Folder className="w-3.5 h-3.5" /> Active Projects
        </span>
        <button
          onClick={onNewProject}
          title="Configure new regional deployment area"
          className="p-1.5 bg-neutral-800 hover:bg-emerald-600 hover:text-neutral-950 rounded text-neutral-300 transition-all flex items-center gap-1 text-xs"
        >
          <Plus className="w-3.5 h-3.5" /> New
        </button>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto">
        {projects.map((p) => (
          <div
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              selectedProjectId === p.id
                ? 'bg-neutral-900 border-emerald-500/40 shadow-md'
                : 'bg-neutral-900/40 border-neutral-800/80 hover:bg-neutral-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-white truncate">{p.name}</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded font-mono shrink-0 ${
                  p.status === 'Optimized'
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-amber-500/10 text-amber-400'
                }`}
              >
                {p.status}
              </span>
            </div>
            <p className="text-xs text-neutral-500 mt-1 line-clamp-2">{p.desc}</p>
            <p className="text-[10px] font-mono text-neutral-600 mt-1">{p.gps}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-neutral-800/80">
        <p className="text-[10px] uppercase tracking-wider text-neutral-600 mb-2">
          Connected Open Data Inlets
        </p>
        <ul className="space-y-1 text-[11px] text-neutral-400">
          <li className="flex items-center justify-between">
            <span>NASA SRTM DEM</span>
            <span className="text-emerald-500">Online</span>
          </li>
          <li className="flex items-center justify-between">
            <span>Copernicus Wind Rose</span>
            <span className="text-emerald-500">Online</span>
          </li>
        </ul>
      </div>
    </aside>
  )
}
