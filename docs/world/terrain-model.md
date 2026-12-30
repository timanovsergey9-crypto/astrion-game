# Eldaria terrain model — v0.1

This module is the first deterministic terrain field for ASTRION. It is deliberately separate from the legacy first-person prototype.

## API
- `sampleHeight(xKm, yKm)`: returns terrain elevation in metres; outside the continent returns a negative ocean depth.
- `sampleCell(xKm, yKm)`: returns elevation and a first-pass water classification.
- `generateHeightGrid(stepKm)`: creates a typed height grid for rendering or further processing.
- `getRiverAnchors()`: returns the river's control anchors and sampled elevations.
- `validateTerrain()`: checks central land, ocean boundary, descending river anchors and relief.

## Model contents
- Deterministic seeded multi-scale value noise.
- Continuous continent edge with a blended coastal shelf.
- Northern mountain arc, western uplands, eastern highlands and south-eastern hills.
- Central valley depression.
- A river valley cut from the northern mountains to the southern coast.
- Three lake basins.

## Known limitations
This is a first terrain field, not a finished realistic heightmap. River and lake water surfaces are currently approximated; watershed routing, tributaries, physically consistent lake outlets, erosion, coastline refinement and visual rendering remain future work. The coarse 1 km grid is for strategic geography, not close-up terrain.
