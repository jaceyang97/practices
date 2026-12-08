/**
 * Title: Tribute to Peter Struycken: Structure XXXIX-'67
 * 1967. Paint on perspex. Museum Boijmans Van Beuningen.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1290, 1512);
  describe('A square lattice of white, grey, charcoal and black bars casts soft shadows on a pale wall. The bars change along two diagonal bands.');
  randomSeed(87);
  noiseSeed(87);
  noLoop();
}

// Each motif occupies a four-by-four module. The outside modules are
// cropped at the edges of the 32-by-32 lattice.
const faces = {
  L: ['..G.','..G.','..GW','....'],
  A: ['..G.','.CG.','.KGW','....'],
  B: ['....','.KG.','.KGW','....'],
  F: ['....','.KG.','.KWW','.K..'],
  E: ['....','.KC.','.KW.','.K..'],
  T: ['....','CKC.','.KW.','.K..'],
  D: ['....','.KC.','.KG.','....'],
  N: ['....','CKC.','.KG.','....'],
  H: ['..G.','.CC.','.KG.','....'],
  M: ['..G.','CCC.','.KG.','....'],
};
const score = [
  'FFFFFFFFF',
  'LBFFFFFET',
  'LABFFFETT',
  'LAABFETTT',
  'LAAADTTTT',
  'LAAHMNTTT',
  'LAHMMMNTT',
  'LHMMMMMNT',
  'LMMMMMMMM',
];

function draw() {
  const ctx = drawingContext;
  paintWall(ctx);

  const silhouette = new Path2D();
  const facesByInk = new Map();
  const unit = 27.475;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const column = x + 2;
      const row = y + 2;
      const motif = score[Math.floor(row / 4)][Math.floor(column / 4)];
      const ink = faces[motif][row % 4][column % 4];
      if (ink === '.') continue;
      if (!facesByInk.has(ink)) facesByInk.set(ink, new Path2D());
      facesByInk.get(ink).rect(x * unit, y * unit, unit, unit);
      silhouette.rect(x * unit, y * unit, unit, unit);
    }
  }

  ctx.save();
  ctx.transform(1, 0.0042, -0.0038, 1, 206.5, 302.5);
  ctx.fillStyle = '#aba8a2';
  ctx.shadowColor = 'rgba(54, 50, 44, 0.16)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetX = 14;
  ctx.shadowOffsetY = 12;
  ctx.fill(silhouette);

  ctx.shadowColor = 'rgba(57, 54, 49, 0.44)';
  ctx.shadowBlur = 9;
  ctx.shadowOffsetX = 10;
  ctx.shadowOffsetY = 6;
  ctx.fill(silhouette);
  ctx.shadowColor = 'transparent';

  const palette = {
    K: ['#000000', '#030304', '#0b0a0c'],
    G: ['#9c9b96', '#aaa9a5', '#b1b1ad'],
    W: ['#e3e0d8', '#e7e4de', '#eeece7'],
    C: ['#434545', '#515353', '#585a5a'],
  };
  for (const [ink, path] of facesByInk) {
    const tone = ctx.createLinearGradient(48, 0, 800, 420);
    const [dark, middle, light] = palette[ink];
    tone.addColorStop(0, dark);
    tone.addColorStop(0.55, middle);
    tone.addColorStop(1, light);
    ctx.fillStyle = tone;
    ctx.fill(path);
  }
  ctx.restore();
  surface();
}

function paintWall(ctx) {
  const light = ctx.createLinearGradient(0, 0, width, 60);
  light.addColorStop(0, '#e2dfe0');
  light.addColorStop(0.52, '#e6e3e4');
  light.addColorStop(1, '#eeedeb');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);

  const shade = ctx.createRadialGradient(0, height, 0, 0, height, 795);
  shade.addColorStop(0, 'rgba(114, 106, 86, 0.13)');
  shade.addColorStop(1, 'rgba(114, 106, 86, 0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);
}

function surface() {
  loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = 4 * (x + y * width);
      const grain = random(-1.25, 1.25);
      const mottling = 5 * (noise(x / 95, y / 88) - 0.5);
      for (let c = 0; c < 3; c++) pixels[offset + c] += grain + mottling;
    }
  }
  updatePixels();
}
