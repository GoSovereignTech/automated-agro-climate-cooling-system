// SIMULATED site-generation math. This is deliberately NOT calling
// SRTM/Copernicus/SoilGrids yet (per the "simulated demo now" decision) —
// it's a deterministic formula seeded by hectares + GPS so different
// projects produce different, stable numbers instead of one hardcoded
// set. When the real DEM/wind-rose pipeline is built, only this file
// needs to change — every component that reads its output shape stays
// the same.
//
// Reference point the formulas are anchored to: the 480ha pitch-deck
// example (−5.4°C, 150m corridor, 32.64M L/day, $69,400).

function seededFraction(seed) {
  let hash = 0
  const str = String(seed)
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash % 1000) / 1000 // deterministic 0..1
}

export function computeSiteEstimate({ hectares = 480, gps = '' } = {}) {
  const h = Number(hectares) > 0 ? Number(hectares) : 480
  const variance = seededFraction(gps || h) // 0..1, stable per project

  const coolingDeltaC = -Math.min(9, 2 + h / 120 + variance * 2.5)
  const corridorWidthM = Math.round(120 + variance * 30) // 120–150m
  const transpirationLpd = Math.round(h * 68000) // L/day, Penman-Monteith reference rate
  const robotFleetSize = Math.max(1, Math.ceil(h / 40))
  const deploymentDays = Math.max(5, Math.ceil(h / 15))
  const costUsd = Math.round(h * 145)

  return {
    hectares: h,
    coolingDeltaC: Number(coolingDeltaC.toFixed(1)),
    corridorWidthM,
    transpirationLpd,
    robotFleetSize,
    deploymentDays,
    costUsd,
  }
}
