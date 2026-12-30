# ASTRION — Eldaria World Specification
**Status:** World-design baseline v1.0  
**Purpose:** Implementation reference for the first continuous strategy/simulation world.  
**Important:** Coordinates and heights are design targets, not a finished terrain model.

## 1. World rules
- One continuous main continent surrounded by ocean; no separate loading-zone regions.
- Main world design bounds: X=0..240 km (west to east), Y=0..190 km (south to north).
- Southern islands lie offshore, approximately X=90..190 km, Y=-15..0 km.
- The player begins in the Central Valley. The rest of the map is gradually revealed by scouts and exploration.
- Geography must affect travel time, settlement placement, farming, trade, defence and warfare.
- The map is not a Minecraft-style voxel world. The intended presentation is a detailed, naturalistic strategy map with terrain shading, forests, rivers, settlements and readable borders.

## 2. Coordinate and elevation plan
Origin (0,0) is the south-west corner of the main-world design bounds. X increases east; Y increases north. Heights are metres above sea level.

| Region | Approximate bounds (km) | Elevation target |
|---|---:|---:|
| Northern mountain range | X 65–185, Y 150–190 | 1,200–3,500 m |
| Western uplands | X 0–65, Y 55–145 | 250–900 m |
| Central Valley | X 95–145, Y 75–115 | 100–350 m |
| Eastern plains | X 155–220, Y 85–150 | 150–500 m |
| Eastern highlands / Stone Crowns | X 175–230, Y 65–145 | 700–1,800 m |
| South-eastern Red Badlands | X 170–230, Y 20–75 | 300–1,100 m |
| South-western Mistlands | X 20–85, Y 20–75 | 0–250 m |
| Southern coastal belt | X 75–175, Y 0–35 | 0–150 m |

These ranges overlap intentionally where foothills transition into plains or valleys. The terrain generator must blend them rather than create rectangular plateaus.

## 3. Regions and gameplay identity
1. **Heart of Eldaria / Central Valley** — fertile river valley, meadows, mixed woodland, lakes and clay. Starting area; suitable for a first village and early farming.
2. **Frost March** — northern snowfields, glaciers and steep mountains. Iron, silver and rare minerals; difficult winter travel.
3. **Green Sea** — western ancient forest and uplands. Timber, game, herbs, hidden ruins and scattered forest communities.
4. **Great Steppes** — eastern open grasslands. Grain, horses and livestock; good cavalry country and long sightlines.
5. **Mistlands** — south-western wetlands and marshes. Peat, medicinal plants and rare wildlife; slow movement but strong defensive terrain.
6. **Red Badlands** — south-eastern dry hills and rocky ground. Copper, clay and stone; sparse water and exposed routes.
7. **Sea Realms** — southern coasts, fishing settlements, harbours and maritime trade.
8. **Dawn Archipelago** — southern offshore islands with distinct local cultures, fish, salt and naval resources.
9. **Stone Crowns** — eastern highlands, mountain lakes, gorges and waterfalls. Stone, iron and strategic passes.

## 4. Major natural features
- **Northern Peaks:** the main north-eastern to north-western mountain system; snow and glaciers feed the river network.
- **Eldar River:** source near (125,172), flows south through the Central Valley and Mirror Lake, then reaches the southern sea near (135,15). Tributaries descend from western and eastern uplands.
- **Mirror Lake:** central lake near (125,105), connected to the Eldar River.
- **Lake of White Winds:** northern-central lake near (100,135).
- **Quiet Waters:** eastern-central lake near (155,95).
- **Forest of Everlasting Shadow:** principal western forest, concentrated around X=15..65, Y=75..140.
- **Kings' Pass:** strategic land corridor through the eastern mountain approaches; exact route must follow the generated elevation saddle.
- **Dawn Delta:** wetland and distributary zone at the Eldar River mouth, near (135,15).

Hydrology rule: rivers flow downhill along the elevation field. The listed points are anchors, not permission to draw rivers uphill or through ridgelines. Lake outlets, tributaries, floodplains and deltas must be derived from the same elevation/hydrology model.

## 5. Climate and seasons
- North: cold, long winters, snow and glaciers.
- West: temperate and wet, dense forest.
- Centre: temperate, fertile, four distinct seasons.
- East: temperate-to-dry, open grassland and steppe.
- South-west: wetland climate with frequent mist and saturated soils.
- South-east: dry, rocky climate with water scarcity.
- Southern coast and islands: warmer maritime climate.
Seasonal effects: spring snowmelt and river floods; summer crop growth; autumn harvest and migration; winter snow, frozen water and reduced movement. Weather should influence production and travel, not merely change sky colour.

## 6. Resources by region
- North: iron, silver, rare minerals, stone, timber at lower elevations.
- West: timber, game, berries, herbs, stone.
- Centre: fertile soil, clay, freshwater fish, timber, reeds.
- East: grain, horses, livestock, salt-trade routes.
- Mistlands: peat, medicinal plants, reeds, rare animals.
- Red Badlands: copper, clay, stone and scarce water.
- Stone Crowns: stone, iron and mountain resources.
- Coast and islands: fish, salt, shell/lime resources and maritime trade.

Resource placement must be spatially clustered and finite or renewable according to resource type. Do not scatter every resource uniformly across the map.

## 7. Exploration and fog of war
- The world exists before the player sees it; undiscovered terrain is hidden by fog of war.
- Scouts reveal terrain, roads, settlements, landmarks and visible military activity within their vision radius.
- Knowledge decays only where the game design explicitly allows it; explored terrain should not randomly become unknown.
- Different units have different vision and movement capabilities.
- The initial player view reveals the Central Valley and nearby approaches, not the whole continent.

## 8. Political geography — provisional
The following are candidate powers, not locked canon:
- Valdoria — northern mountain kingdom.
- Elmark — western forest kingdom.
- Aurelia — eastern plains kingdom.
- Sarvena — southern maritime league.
- Rag nar / Ragнар — south-eastern principality (working spelling to be resolved).
- Mistlands Union — south-western marsh communities.
Independent groups may include northern clans, steppe tribes, mountain communities, the free city of Taris, island principalities and forest settlements.

The Central Valley should begin as a frontier of small settlements, ruins and open land rather than a pre-built superpower. Borders and alliances may change through simulation.

## 9. Implementation order
1. Build a deterministic elevation field for the full map bounds.
2. Derive watersheds, river paths, lakes, wetlands and coastline from elevation.
3. Apply climate bands and seasonal rules.
4. Generate biome masks and resource regions.
5. Add roads, passes and candidate settlement sites using terrain suitability.
6. Add provisional political regions and fog-of-war reveal.
7. Validate that rivers flow downhill, coastlines are connected, passes are traversable and the Central Valley is viable for the starting settlement.

## 10. Acceptance checks
- No gaps or unloaded edges inside the defined main-world bounds.
- No river segment climbs uphill or crosses a ridge without a pass.
- Each major region has a distinct terrain, climate and resource identity.
- The Central Valley has freshwater, arable land, buildable ground and at least two viable expansion routes.
- Mountain ranges, wetlands and rivers materially affect pathfinding and military movement.
- Scouts reveal the world progressively; the initial view does not expose the whole map.
- This document is a design baseline, not evidence that these systems have already been implemented.
