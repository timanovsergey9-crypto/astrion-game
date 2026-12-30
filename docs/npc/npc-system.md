# ASTRION NPC system

## Current implementation
- Procedural humanoid mesh characters assembled from Three.js geometry (not voxel people).
- Seven role presets: farmer, woodcutter, blacksmith, guard, merchant, builder, villager.
- Distinct clothing palettes, skin/hair variation, profession props, face details, boots, belts and headwear.
- Pivot-based articulated rig: hips/knees, shoulders/elbows, torso and head.
- Animation states: idle breathing, walk cycle, work/tool swing, carry posture and talk gestures.
- Optional movement target navigation with smooth turning.

## API
- \`createVillager(THREE, { role, seed, name, position, scale })\`
- \`updateVillager(npc, delta, elapsedSeconds, { action, heading, target, moveSpeed, lookAt })\`
- \`createVillageNPCs(THREE, { count, seed, radius })\`

## Preview
Open \`npc-showcase.html\` on GitHub Pages. Choose a profession and animation, or inspect a moving group.

## Integration notes
This is the first functional NPC presentation module, separate from the legacy 2D root prototype. The next integration step is connecting villagers to settlement jobs, schedules, needs, homes, pathfinding and interaction systems. It does not yet implement full AI needs, dialogue, family simulation, collision-aware navigation, or motion-captured animation. Geometry is procedural and deliberately lightweight; a production character art pass can replace the meshes while retaining the update API.
