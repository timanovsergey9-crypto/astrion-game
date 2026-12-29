# ASTRION — First Kingdom: Game Design

## Vision
ASTRION is an original first-person open-world voxel-inspired fantasy survival and civilization game. It combines the freedom to explore, mine, craft and build with a living settlement simulation: autonomous inhabitants, homes, professions, happiness, trade, leadership and castle governance. Minecraft is a reference for the intuitive first-person sandbox loop, not a source to copy: ASTRION must have its own world, art direction, creatures, materials, systems and identity.

The long-term world can evolve from medieval kingdoms through industry and advanced technology to galactic civilizations.

## Camera and world
- First-person camera as the primary view, with free mouse/look control.
- A continuous explorable world with editable terrain and placeable building pieces/blocks.
- Distinctive, detailed voxel-inspired visuals with original materials, architecture, vegetation, creatures and effects.
- Core interactions: walk, run, jump, swim, gather, mine, craft, build, farm, hunt, trade and explore.
- Optional third-person camera may be considered later, but is not the primary design.

## Core pillars
- **Survival sandbox:** gather, craft, build, eat and drink; explore caves and wilderness.
- **Living settlement:** inhabitants have individual needs, routines, relationships, goals and independent progression.
- **Player freedom:** build a home, village, fortified town or castle and shape the surrounding land.
- **Civic simulation:** happiness, trust, public order, leadership and the possibility of a citizen vote to remove an unpopular ruler.
- **Ecology and production:** farming, animals, bees, apiaries, natural resources and production chains.
- **Exploration:** biomes, caves, ruins, rare resources, travelling visitors and discoveries.

## First region: Eldaria
A large fantasy region with forests, meadows, rivers, lakes, mountains, caves, wetlands and other biomes. The first playable area should be compact enough to build and test the core loop, then expand through additional regions.

## Main gameplay loop
Explore → gather resources → craft tools → secure food and drinking water → build shelter → attract inhabitants → establish production → grow a settlement → govern and defend it → explore further.

## Survival: resources, food and water
- Gather wood, stone, soil, clay, sand, ores, fuel, fibres, plants and other world materials.
- Mine and process copper, iron, precious metals and rare materials as progression unlocks.
- Food sources include farming, orchards, gathering, hunting, fishing, animal husbandry and bee products.
- Food has meaningful uses: eating, cooking, preserving, trading and supplying inhabitants.
- The player and inhabitants need safe drinking water. Water can be collected from suitable sources and made potable using appropriate early-game methods such as boiling, filtering or later infrastructure.
- Water sources differ in reliability and quality. Dirty or unsafe water should carry a clear risk; the game should communicate this fairly rather than punish players without warning.
- Settlements need dependable food and water storage and distribution.

## Bees and apiaries
- Bees inhabit suitable flowering biomes and can be discovered in the wild.
- Players can carefully collect or establish colonies and build apiaries.
- Bees need flowers, suitable habitat and seasonal care.
- Apiaries produce honey and wax; these can be eaten, crafted, used in trade and developed into further products.
- Healthy habitats and nearby flowers improve colony productivity. Bees are part of the living ecosystem, not just a resource node.

## Autonomous inhabitants
Every inhabitant is an individual simulated character with:
- Name, age, personality, skills, occupation and personal inventory/property.
- Needs such as food, safe drinking water, shelter, rest, safety and social contact.
- Happiness, health, trust in the ruler and relationships with other inhabitants.
- Daily routines: work, travel, rest, socialise, trade, learn and contribute to the settlement.
- Long-term goals and the ability to improve skills and change occupation.

### Housing and self-development
- The player can designate settlement areas and provide basic infrastructure, but inhabitants should not need micromanagement for every action.
- Homeless newcomers can seek materials, choose a suitable plot and build or improve their own home when resources and permissions allow.
- Inhabitants can save resources, establish workshops, become skilled specialists and gradually improve their living conditions.
- Construction must respect land ownership, safety, available materials and settlement rules.

### Travellers and newcomers
Potential arrivals include travellers, merchants, craftspeople, families, refugees and people who have lost their way. They may request shelter, work or permission to settle. The player can welcome or turn them away. New arrivals have individual skills, needs and motivations; they are not guaranteed to be beneficial.

## Happiness, legitimacy and elections
- Happiness is influenced by reliable food and water, housing, safety, work conditions, taxes, fairness, access to services, freedom and community relationships.
- Low happiness can reduce productivity, increase disputes, cause people to leave or trigger organised demands for change.
- In a town or castle settlement, eligible inhabitants can initiate a vote to remove the player from leadership when dissatisfaction and loss of trust become severe.
- Voting should be based on simulated citizen opinions, public support and transparent rules, not a random event.
- If the player loses, they lose the ruler role and its privileges, but should be able to remain in the world as an ordinary inhabitant, seek support, negotiate or attempt to regain leadership through legitimate play.
- The player can improve legitimacy by listening to requests, maintaining supplies, protecting residents and governing fairly.

## Building and settlements
- Free placement and construction using blocks, structural pieces and decorative components.
- Build shelters, houses, farms, wells, cisterns, roads, bridges, workshops, markets, walls, towers, gates, keeps and castles.
- Buildings have practical functions, material requirements, durability and upgrade paths.
- Residents can contribute to construction and repair when assigned or when their own needs and goals lead them to do so.
- Settlements should visibly grow from small camps into villages, towns and fortified cities.

## First prototype — current implementation status
The repository contains an early browser-based Three.js first-person voxel test (`prototype-3d.html`) alongside the older isometric Canvas experiment (`index.html`). The 3D test has Android-oriented touch controls: left virtual joystick, right-side swipe look, action buttons and a local save for some player data. Desktop keyboard/mouse support remains available. It is an experimental prototype, not a finished mobile game.

Currently implemented in the 3D test:
1. Small procedural block landscape, trees, a water pool and exposed stone outcrops.
2. First-person movement, look, jumping, mining and block placement.
3. Small resource inventory, food, thirst and health loop.
4. Basic crafting recipes for planks, bread, a simple house, farm, well, apiary and stone wall.
5. Villager prototype with simple job labels, home locations, hunger/thirst meters, daytime work targets and night-time return-home behaviour; occasional traveller arrivals, simple happiness changes and a rudimentary ruler vote.
6. A simple apiary with animated bees and prototype honey/wax yields; farms periodically add food.
8. Prototype wildlife: deer, rabbits and boars roam, flee from the player and can be hunted for food and hides.
9. A continuous day/night lighting and sky-colour cycle.
7. Local browser storage for inventory, player position, village data, structure metadata and mined/placed block changes; periodic autosave and save-on-background/page-exit.

Important limitations to fix before calling this playable release-ready:
- Villager AI now has an early day/night routine and basic needs/job targets, but it is still a lightweight prototype: no pathfinding, real work output, family/relationship simulation, autonomous construction or individual vote model yet.
- Voting is a simple prototype mechanic, not yet a robust citizen-by-citizen election or actual player-role system.
- Water is currently treated as drinkable at the test pool or a built well; filtering/boiling and water quality are not yet implemented.
- Farming, apiaries, crafting and structures are simplified prototypes; bee colonies, seasons and complete production chains are not yet simulated.
- World changes are stored locally as block additions/removals, but saves are device/browser-specific, have not yet been stress-tested for very large builds, and are not synchronised to a server.
- The world currently has one small test biome, basic primitive visuals, no multiplayer and no production backend.

Next milestones:
1. Stress-test mobile controls, camera collision, performance and persistent world saves; add save export/import and recovery safeguards.
2. Expand villager simulation with navigation around obstacles, real profession outputs, personal inventories, families and autonomous construction.
3. Expand inventory, tools, crafting, resource deposits and building-piece placement.
4. Implement usable farms, wells, water treatment, cooking and storage.
5. Deepen villager needs, schedules, jobs, relationships and autonomous home-building goals.
6. Implement transparent citizen support, protests, elections and loss/return of leadership.
7. Expand multiple biomes, wildlife species, animal behaviour, flower ecosystems, bee colony care and apiary products.
8. Expand settlement building, defence, combat and larger world simulation.

## Tactical and social systems
- Combat, equipment, hostile creatures, defence and later player-led armies.
- Trade and relationships between settlements.
- Castle sieges and territorial conflict are later milestones, not prerequisites for the first survival prototype.

## Four long-term eras
1. Kingdoms — villages, castles, farming, mining, trade, steel and fantasy discoveries.
2. Industry — workshops, engines, railways and airships.
3. Technology — advanced energy, robotics and orbital infrastructure.
4. Galactic Empires — colonies, fleets and interplanetary conflict.

## Constraints and originality
- Start with a zero-budget approach, using free tooling and properly licensed or original assets.
- Do not copy Minecraft's textures, branding, characters, sounds, code or distinctive proprietary content. Use the first-person block sandbox as a broad genre reference while creating original ASTRION content.
- Build a fun, stable single-player experience first. Multiplayer is a later goal after simulation, networking, server architecture, hosting cost and load testing are proven.
- Be honest about prototype scope and technical limitations; do not describe an early demo as a finished MMO.
