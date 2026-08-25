import React, { useState } from 'react'
import { Wind, Download, ArrowUpRight } from 'lucide-react'
import ProjectSidebar from '../../components/ProjectSidebar.jsx'
import NewProjectModal from '../../components/NewProjectModal.jsx'
import AnalyticalPanel from '../../components/AnalyticalPanel.jsx'
import BeforeAfterPanel from '../../components/BeforeAfterPanel.jsx'

const INITIAL_PROJECTS = [
  {
    id: 'p1',
    name: 'Mopti Sector-B Prototype',
    desc: '480-hectare reference layout optimized for Harmattan reversals.',
    gps: '14.4974 N, 4.1944 W',
    country: 'Mali',
    hectares: 480,
    status: 'Optimized',
  },
  {
    id: 'p2',
    name: 'Tahoua Community Forest',
    desc: 'High-friction mitigation zone with dedicated transhumance grazing path.',
    gps: '14.8888 N, 5.2667 E',
    country: 'Niger',
    hectares: 260,
    status: 'Draft',
  },
]

const HARVEST_STEPS = [
  'Querying NASA SRTM digital elevation models…',
  'Harvesting Copernicus wind rose history…',
  'Mapping SoilGrids moisture matrices…',
  'Synthesizing venturi microclimate paths…',
]

const EMPTY_FORM = { name: '', desc: '', gps: '', country: 'Mali', hectares: '480' }

export default function Dashboard({ onExit }) {
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [selectedProjectId, setSelectedProjectId] = useState(INITIAL_PROJECTS[0].id)
  const [activeTab, setActiveTab] = useState('analytical') // 'analytical' | 'design'

  const [isCreating, setIsCreating] = useState(false)
  const [newProject, setNewProject] = useState(EMPTY_FORM)
  const [isHarvesting, setIsHarvesting] = useState(false)
  const [harvestStep, setHarvestStep] = useState('')

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0]

  function handleCreateProject(e) {
    e.preventDefault()
    setIsHarvesting(true)

    HARVEST_STEPS.forEach((step, index) => {
      setTimeout(() => {
        setHarvestStep(step)
        if (index === HARVEST_STEPS.length - 1) {
          setTimeout(() => {
            const id = `p${projects.length + 1}`
            const created = {
              id,
              name: newProject.name || 'Unnamed Site Area',
              desc: newProject.desc || 'Automated satellite landscape layout.',
              gps: newProject.gps || '12.3714 N, 1.5197 W',
              country: newProject.country || 'Mali',
              hectares: Number(newProject.hectares) || 480,
              status: 'Optimized',
            }
            setProjects((prev) => [...prev, created])
            setSelectedProjectId(id)
            setIsHarvesting(false)
            setIsCreating(false)
            setNewProject(EMPTY_FORM)
            setActiveTab('analytical')
          }, 900)
        }
      }, index * 900)
    })
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col">
      <header className="border-b border-neutral-800/80 px-6 py-4 flex items-center justify-between">
        <button onClick={onExit} className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white">
          <Wind className="w-4 h-4 text-emerald-500" /> Seeds of Sovereignty
        </button>
        <span className="text-xs font-mono text-neutral-600">WGS84 Reference Grid</span>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <ProjectSidebar
          projects={projects}
          selectedProjectId={selectedProjectId}
          onSelect={setSelectedProjectId}
          onNewProject={() => setIsCreating(true)}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-500 mb-1">
                Target Microclimate Zone · {currentProject.country}
              </p>
              <h2 className="text-2xl font-serif text-white">{currentProject.name}</h2>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-emerald-500/50 rounded-lg text-xs text-neutral-300">
              <Download className="w-3.5 h-3.5" /> Export CAD Design
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {isHarvesting && (
            <div className="mb-6 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-emerald-400 font-mono">
              Automated remote data acquisition in progress — {harvestStep}
            </div>
          )}

          <div className="flex items-center gap-2 mb-6 border-b border-neutral-800/80">
            {['analytical', 'design'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-emerald-500 text-emerald-400'
                    : 'border-transparent text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {tab === 'analytical' ? 'Analytical Calculator' : 'Before / After Design'}
              </button>
            ))}
          </div>

          {activeTab === 'analytical' ? (
            <AnalyticalPanel project={currentProject} />
          ) : (
            <BeforeAfterPanel project={currentProject} />
          )}
        </main>
      </div>

      {isCreating && (
        <NewProjectModal
          value={newProject}
          onChange={setNewProject}
          onSubmit={handleCreateProject}
          onCancel={() => setIsCreating(false)}
          isHarvesting={isHarvesting}
          harvestStep={harvestStep}
        />
      )}
    </div>
  )
}
