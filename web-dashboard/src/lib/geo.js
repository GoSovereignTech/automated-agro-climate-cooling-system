// Small GPS helpers. No external dependencies — parses the free-text
// coordinate field from NewProjectModal and builds a real satellite
// basemap image URL from it (no upload, no API key required).

export function parseGPS(input) {
  if (!input) return null
  const cleaned = String(input).replace(/°/g, '')
  const match = cleaned.match(
    /(-?\d+(?:\.\d+)?)\s*([NnSs])?\s*,\s*(-?\d+(?:\.\d+)?)\s*([EeWw])?/
  )
  if (!match) return null

  const [, latStr, latDir, lngStr, lngDir] = match
  let lat = parseFloat(latStr)
  let lng = parseFloat(lngStr)
  if (Number.isNaN(lat) || Number.isNaN(lng)) return null

  if (latDir && latDir.toUpperCase() === 'S') lat = -Math.abs(lat)
  if (lngDir && lngDir.toUpperCase() === 'W') lng = -Math.abs(lng)

  return { lat, lng }
}

// Esri's World Imagery export endpoint is free and keyless for
// prototyping (it is rate-limited — fine for a demo/capstone, not for
// production scale). Swap this for Mapbox/Sentinel Hub if the project
// needs a higher request volume later.
export function buildSatelliteUrl({ lat, lng, radiusKm = 3, width = 900, height = 520 }) {
  const latDelta = radiusKm / 111
  const lngDelta = radiusKm / (111 * Math.cos((lat * Math.PI) / 180) || 1)

  const minLon = lng - lngDelta
  const maxLon = lng + lngDelta
  const minLat = lat - latDelta
  const maxLat = lat + latDelta

  const params = new URLSearchParams({
    bbox: `${minLon},${minLat},${maxLon},${maxLat}`,
    bboxSR: '4326',
    imageSR: '4326',
    size: `${width},${height}`,
    format: 'jpg',
    f: 'image',
  })

  return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?${params.toString()}`
}
