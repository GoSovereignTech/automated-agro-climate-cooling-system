# Photorealistic pitch imagery — prompt templates

The dashboard's "Before / After" tab uses a *real* satellite photo (before)
plus a *schematic* overlay (after) — both generated automatically, no
image tool needed. Those are accurate to the data but not persuasive as
standalone pitch-deck visuals.

For the photorealistic "vision" render to put in front of a country
leader (splash page hero, pitch deck cover), run a prompt like the one
below through an image generator (Claude's own image creation if you
have access to it in a different surface, Midjourney, DALL-E, etc.) —
we don't have image generation wired into this chat/build session.

## Template

Replace the bracketed fields per country using `regionSpecies.js` for
the mid-season species name.

```
A wide aerial photograph of a [COUNTRY] savanna/Sahel landscape at golden
hour, showing an engineered agroforestry cooling corridor: a wide open
grass-and-laterite-clay wind channel curving through the land, flanked by
circular islands of dense fruit trees ([MID-SEASON SPECIES]) ringed by
tall clump bamboo windbreaks. In the distance, a small village or farm
community sits at the end of the corridor, visibly shaded and cooler than
the surrounding open land. Photorealistic, documentary aerial
photography style, warm natural light, no text or UI overlays.
```

## Per-country substitutions

| Country | Mid-season species to reference |
|---|---|
| Mali | Shea (Vitellaria paradoxa) |
| Niger | Néré / African locust bean (Parkia biglobosa) |
| Burkina Faso | Shea (Vitellaria paradoxa) |
| Zambia | Marula (Sclerocarya birrea) |
| Ethiopia | Tamarind (Tamarindus indica) |
| Sudan | Tamarind (Tamarindus indica) |

Keep the generated image as reference/concept art only — it's not tied
to any real site's actual topography, unlike the in-app Before/After tab.
