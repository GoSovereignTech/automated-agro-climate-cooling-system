// Region-aware fruit/forage recommendations for the staggered-harvest
// panel. Bamboo stays the fixed structural windbreak species across every
// country (it's the core engineered element of the corridor design, per
// the original spec) — what varies by country is the fruit/forage layer.
//
// ⚠️ These species lists are a plausible first-pass starting point for
// the demo, not a vetted agronomic recommendation. Before this is shown
// to an actual government official as a real proposal, get a local
// agronomist or extension service to confirm species suitability, soil
// fit, and invasiveness risk for the specific site — wrong species
// advice in a real food-security pitch is a serious credibility (and
// safety) risk, not just a cosmetic detail.

export const COUNTRIES = [
  'Mali',
  'Niger',
  'Burkina Faso',
  'Zambia',
  'Ethiopia',
  'Sudan',
]

export const SPECIES_BY_COUNTRY = {
  Mali: {
    early: 'Moringa (Moringa oleifera) — leaves',
    mid: 'Shea (Vitellaria paradoxa)',
    late: 'Baobab (Adansonia digitata)',
  },
  Niger: {
    early: 'Moringa (Moringa oleifera) — leaves',
    mid: 'Néré / African locust bean (Parkia biglobosa)',
    late: 'Desert date (Balanites aegyptiaca)',
  },
  'Burkina Faso': {
    early: 'Moringa (Moringa oleifera) — leaves',
    mid: 'Shea (Vitellaria paradoxa)',
    late: 'Baobab (Adansonia digitata)',
  },
  Zambia: {
    early: 'Guava',
    mid: 'Marula (Sclerocarya birrea)',
    late: 'Masuku / wild loquat (Uapaca kirkiana)',
  },
  Ethiopia: {
    early: 'Moringa (Moringa oleifera) — leaves',
    mid: 'Tamarind (Tamarindus indica)',
    late: 'Baobab (Adansonia digitata)',
  },
  Sudan: {
    early: 'Moringa (Moringa oleifera) — leaves',
    mid: 'Tamarind (Tamarindus indica)',
    late: 'Doum palm (Hyphaene thebaica)',
  },
}

export function getSpecies(country) {
  return SPECIES_BY_COUNTRY[country] || SPECIES_BY_COUNTRY.Mali
}
