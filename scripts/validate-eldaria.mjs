import { validateTerrain, generateHeightGrid } from "../src/world/eldaria-terrain.js";

const result = validateTerrain();
console.log("ASTRION Eldaria terrain validation");
console.log(JSON.stringify(result, null, 2));

const grid = generateHeightGrid(2);
if (grid.heights.length !== grid.cols * grid.rows) {
  throw new Error("Height grid dimensions do not match its data.");
}
if (!result.ok) {
  throw new Error("Terrain validation failed.");
}
console.log(`PASS: ${grid.cols}x${grid.rows} height grid generated.`);
