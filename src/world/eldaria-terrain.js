// ASTRION — Eldaria deterministic terrain baseline
// Pure JavaScript, no dependencies. Coordinates are kilometres; height is metres.
export const WORLD = Object.freeze({ widthKm: 240, heightKm: 190, seaLevel: 0, cellKm: 1, seed: 731942 });

const river = [
  [125,172],[119,158],[112,145],[111,132],[120,120],
  [125,105],[129,91],[132,76],[135,59],[136,42],[135,15]
];

const lakes = [
  { x:125, y:105, rx:8, ry:6, surface:165 },
  { x:100, y:135, rx:5, ry:4, surface:410 },
  { x:155, y:95, rx:5, ry:4, surface:230 }
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = t => { t = clamp(t, 0, 1); return t*t*(3-2*t); };
const gauss = (x,y,cx,cy,sx,sy,amp) =>
  amp * Math.exp(-(((x-cx)/sx)**2 + ((y-cy)/sy)**2) * 0.5);

function hash(x, y, seed = WORLD.seed) {
  let n = (Math.imul(x|0, 374761393) + Math.imul(y|0, 668265263) + seed) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}
function valueNoise(x,y,scale) {
  const gx = Math.floor(x/scale), gy = Math.floor(y/scale);
  const tx = smooth((x/scale)-gx), ty = smooth((y/scale)-gy);
  const a = hash(gx,gy), b = hash(gx+1,gy), c = hash(gx,gy+1), d = hash(gx+1,gy+1);
  const ab = a+(b-a)*tx, cd = c+(d-c)*tx;
  return (ab+(cd-ab)*ty)*2-1;
}

function continentMask(x,y) {
  const dx = (x-120)/119, dy = (y-95)/94;
  const edgeNoise = valueNoise(x+800,y-400,24)*0.035 + valueNoise(x,y,9)*0.012;
  const radius = Math.sqrt(dx*dx + dy*dy) + edgeNoise;
  return 1 - smooth((radius-0.91)/0.11);
}

function nearestRiver(x,y) {
  let best = { distance: Infinity, along: 0 };
  let traversed = 0;
  for (let i=0;i<river.length-1;i++) {
    const [ax,ay] = river[i], [bx,by] = river[i+1];
    const vx=bx-ax, vy=by-ay, len=Math.hypot(vx,vy);
    const t=clamp(((x-ax)*vx+(y-ay)*vy)/(len*len),0,1);
    const px=ax+vx*t, py=ay+vy*t;
    const distance=Math.hypot(x-px,y-py);
    if(distance<best.distance) best={distance,along:traversed+len*t};
    traversed+=len;
  }
  return { ...best, total: traversed };
}

export function sampleHeight(x,y) {
  if (x<0 || x>WORLD.widthKm || y<0 || y>WORLD.heightKm) return -1200;
  const land = continentMask(x,y);
  if (land <= 0.001) return -1200;

  let h = 115 + 95*valueNoise(x,y,42) + 32*valueNoise(x,y,13) + 10*valueNoise(x,y,4);
  // Northern mountain arc and foothills.
  h += gauss(x,y,78,169,24,18,1900);
  h += gauss(x,y,119,177,27,19,2500);
  h += gauss(x,y,160,169,25,18,2100);
  h += gauss(x,y,184,158,17,20,950);
  // Western uplands, eastern Stone Crowns, and south-eastern badlands.
  h += gauss(x,y,35,102,34,40,520);
  h += gauss(x,y,201,108,27,36,1050);
  h += gauss(x,y,199,49,26,22,650);
  // Central valley depression and southern coastal shelf.
  h -= gauss(x,y,122,98,35,29,170);
  h -= gauss(x,y,126,24,62,20,95);

  // The river cuts a continuous descending valley from the northern range to the sea.
  const r = nearestRiver(x,y);
  // The main river reaches the central lake at (125,105). From that
  // confluence downstream it remains at sea level, never rising again.
  const lakeAlong = nearestRiver(125,105).along;
  const riverSurface = 1720 * Math.max(0, 1 - r.along / lakeAlong);
  const channelEnvelope = riverSurface + Math.max(0,r.distance-0.35)*95;
  h = Math.min(h, channelEnvelope);

  // Lake basins are lowered toward their target water surfaces.
  for (const lake of lakes) {
    const q = ((x-lake.x)/lake.rx)**2 + ((y-lake.y)/lake.ry)**2;
    if (q < 1.8) h = Math.min(h, lake.surface - 12 + Math.max(0,q-0.5)*45);
  }

  // Blend the land edge down to sea level instead of creating a vertical wall.
  h = Math.max(0, h * land);
  return Math.round(h);
}

export function sampleCell(x,y) {
  const elevation = sampleHeight(x,y);
  const riverInfo = nearestRiver(x,y);
  const isRiver = riverInfo.distance <= 0.55 && elevation >= 0;
  const lake = lakes.find(l => (((x-l.x)/l.rx)**2 + ((y-l.y)/l.ry)**2) <= 1);
  return {
    x, y, elevation,
    water: isRiver || Boolean(lake),
    waterKind: lake ? "lake" : isRiver ? "river" : null
  };
}

export function generateHeightGrid(stepKm = WORLD.cellKm) {
  if (!(stepKm > 0 && stepKm <= 5)) throw new RangeError("stepKm must be in (0, 5].");
  const cols = Math.floor(WORLD.widthKm/stepKm)+1;
  const rows = Math.floor(WORLD.heightKm/stepKm)+1;
  const heights = new Int16Array(cols*rows);
  for(let row=0;row<rows;row++) {
    for(let col=0;col<cols;col++) {
      heights[row*cols+col] = sampleHeight(col*stepKm,row*stepKm);
    }
  }
  return { cols, rows, stepKm, heights };
}

export function getRiverAnchors() {
  return river.map(([x,y]) => ({x,y,elevation:sampleHeight(x,y)}));
}

export function validateTerrain() {
  const anchors = getRiverAnchors();
  const riverMonotonic = anchors.every((p,i) => i===0 || p.elevation <= anchors[i-1].elevation);
  const valley = sampleHeight(122,98);
  const northernPeak = Math.max(sampleHeight(119,177),sampleHeight(160,169),sampleHeight(78,169));
  const result = {
    inBounds: sampleHeight(120,95) >= 0 && sampleHeight(240,190) <= 0,
    riverMonotonic,
    riverAnchors: anchors,
    centralValleyElevation: valley,
    northernPeakElevation: northernPeak,
    hasRelief: northernPeak > valley + 700
  };
  result.ok = result.inBounds && result.riverMonotonic && result.hasRelief;
  return result;
}
